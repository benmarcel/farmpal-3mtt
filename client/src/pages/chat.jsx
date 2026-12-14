import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { marked } from "marked";
import DOMPurify from "dompurify";

// Suggested questions for the empty chat screen
const suggestedQuestions = [
  {
    icon: "eco",
    title: "Crop Health & Diseases",
    description: "Identify common pests and crop diseases.",
    question: "How can I identify common crop diseases?",
  },
  {
    icon: "grass",
    title: "Soil & Fertilizer",
    description: "Improve soil fertility and crop nutrition.",
    question: "How can I improve my soil fertility?",
  },
  {
    icon: "agriculture",
    title: "Livestock Management",
    description: "Get advice on animal care and feeding.",
    question: "What are the best practices for managing poultry?",
  },
  {
    icon: "water_drop",
    title: "Weather & Irrigation",
    description: "Plan watering and daily field activities.",
    question: "How do I plan irrigation for my crops?",
  },
];

// Reusable Material Symbols icon
const Icon = ({ name, className = "" }) => (
  <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>
    {name}
  </span>
);

function Chat() {
  const [messages, setMessages] = useState([]);
  const [typedQuestion, setTypedQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [currentSpeakingId, setCurrentSpeakingId] = useState(null);
  const [error, setError] = useState("");

  const chatRef = useRef(null);
  const inputRef = useRef(null);
  const imageInputRef = useRef(null);
  const recognitionRef = useRef(null);
  const speechRef = useRef(null);

  const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

  // Automatically scroll to the latest message
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  // Clean up speech recognition and synthesis on unmount
  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();

      if ("speechSynthesis" in window) {
        speechRef.current = null;
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const addMessage = (text, type) => {
    const newMessage = {
      id: crypto.randomUUID(),
      text,
      type,
      createdAt: new Date(),
    };

    setMessages((previous) => [...previous, newMessage]);
  };

  // Send text to FarmPal
  const sendText = async (e) => {
    e.preventDefault();

    const message = typedQuestion.trim();

    if (!message || isLoading || isListening) return;

    setError("");
    addMessage(message, "user");
    setTypedQuestion("");
    setIsLoading(true);

    try {
      const res = await axios.post(`${baseUrl}/farmpal/ai/ask`, { message });

      if (!res.data?.reply) {
        throw new Error("Unexpected server response.");
      }

      addMessage(res.data.reply, "ai");
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "Unable to get a response. Please try again.",
      );

      console.error("Text request error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Fill the input with a suggested question
  const selectQuestion = (question) => {
    setTypedQuestion(question);
    inputRef.current?.focus();
  };

  // Voice recognition
  const startVoice = () => {
    if (isLoading) return;

    if (isListening) {
      recognitionRef.current?.stop();
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError(
        "Voice input is not supported by your browser. Try Chrome or Edge.",
      );
      return;
    }

    setError("");

    const recognition = new SpeechRecognition();

    recognitionRef.current = recognition;
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;

      setTypedQuestion(transcript);
      inputRef.current?.focus();
    };

    recognition.onspeechend = () => {
      recognition.stop();
    };

    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };

    recognition.onerror = (err) => {
      setIsListening(false);

      if (err.error !== "aborted") {
        setError(`Voice input error: ${err.error}`);
      }
    };

    try {
      recognition.start();
    } catch {
      setIsListening(false);
      setError("Unable to start voice recognition.");
    }
  };

  // Upload an image for diagnosis
  const submitImage = async (e) => {
    const file = e.target.files?.[0];

    // Allow the same image to be selected again
    e.target.value = "";

    if (!file || isLoading || isListening) return;

    setError("");

    const MAX_SIZE_MB = 2;
    const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setError(`Image too large. Maximum size is ${MAX_SIZE_MB} MB.`);
      return;
    }

    addMessage(`Photo uploaded: ${file.name}`, "user");
    setIsLoading(true);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post(`${baseUrl}/farmpal/ai/diagnose`, formData);

      if (!res.data?.reply) {
        throw new Error("Unexpected server response.");
      }

      addMessage(res.data.reply, "ai");
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "Unable to analyse the image. Please try again.",
      );

      console.error("Image upload error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Sanitize Markdown before rendering
  const renderMarkdown = (text) => {
    return DOMPurify.sanitize(marked.parse(text));
  };

  // Read AI messages aloud
  const speakMessage = (text, messageId) => {
    if (!("speechSynthesis" in window)) {
      setError("Text-to-speech is not supported by your browser.");
      return;
    }

    const wasSpeaking = currentSpeakingId === messageId;

    speechRef.current = null;
    window.speechSynthesis.cancel();
    setCurrentSpeakingId(null);

    if (wasSpeaking) return;

    // Convert Markdown into readable plain text
    const plainText = new DOMParser().parseFromString(
      renderMarkdown(text),
      "text/html",
    ).body.textContent;

    const speech = new SpeechSynthesisUtterance(plainText);

    speech.lang = "en-US";
    speech.rate = 1;

    speechRef.current = speech;
    setCurrentSpeakingId(messageId);

    const resetSpeech = () => {
      if (speechRef.current === speech) {
        speechRef.current = null;
        setCurrentSpeakingId(null);
      }
    };

    speech.onend = resetSpeech;
    speech.onerror = resetSpeech;

    window.speechSynthesis.speak(speech);
  };

  const formatTime = (date) =>
    date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="flex flex-col h-[calc(100dvh-5rem)] min-h-0 bg-light-surface font-body text-light-on-surface">
      {/* Scrollable Chat Area */}
      <main
        ref={chatRef}
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain"
      >
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-10">
          {/* Empty Chat State */}
          {messages.length === 0 && (
            <section className="max-w-2xl mx-auto">
              <div className="flex flex-col items-center text-center mb-8 md:mb-10">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center mb-5">
                  <Icon name="eco" className="text-4xl" />
                </div>

                <span className="inline-flex items-center gap-1.5 bg-light-secondary-container text-light-primary rounded-full px-3 py-1.5 text-label-sm mb-4">
                  <Icon name="auto_awesome" />
                  Smart Farming Assistant
                </span>

                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  How can I help your{" "}
                  <span className="text-light-primary-container">
                    farm today?
                  </span>
                </h2>

                <p className="text-body-md text-light-on-surface-variant max-w-md mt-3 text-pretty">
                  Ask about crop health, livestock management, soil fertility,
                  or upload a photo for crop diagnosis.
                </p>
              </div>

              {/* Suggested Questions */}
              <div>
                <h3 className="text-label-lg text-light-on-surface-variant mb-3">
                  Suggested questions
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  {suggestedQuestions.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => selectQuestion(item.question)}
                      className="group text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 md:p-5 hover:border-light-primary hover:bg-light-surface-container-low transition-all duration-200 focus-visible:outline-2 focus-visible:outline-light-primary"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center">
                          <Icon name={item.icon} className="text-title-lg" />
                        </div>

                        <Icon
                          name="arrow_outward"
                          className="text-light-outline group-hover:text-light-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"
                        />
                      </div>

                      <h4 className="font-title text-title-md text-light-on-surface mb-1">
                        {item.title}
                      </h4>

                      <p className="text-body-sm text-light-on-surface-variant">
                        {item.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Chat Messages */}
          <div className="flex flex-col gap-6" role="log" aria-live="polite">
            {messages.map((msg) => {
              const isUser = msg.type === "user";
              const isSpeaking = currentSpeakingId === msg.id;

              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2 md:gap-3 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {/* AI Avatar */}
                  {!isUser && (
                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-light-primary text-white flex items-center justify-center shrink-0">
                      <Icon name="eco" className="text-title-lg" />
                    </div>
                  )}

                  <div
                    className={`min-w-0 flex flex-col gap-1.5 ${
                      isUser
                        ? "items-end max-w-[85%] md:max-w-[75%]"
                        : "items-start max-w-[calc(100%-3rem)] md:max-w-[85%]"
                    }`}
                  >
                    {/* Sender and Timestamp */}
                    <div className="flex items-center gap-2 px-1">
                      <span className="text-label-sm text-light-on-surface font-semibold">
                        {isUser ? "You" : "FarmPal"}
                      </span>

                      <span className="text-[11px] text-light-outline">
                        {formatTime(msg.createdAt)}
                      </span>
                    </div>

                    {/* Message Bubble */}
                    <div
                      className={`px-4 py-3 md:px-5 md:py-4 text-body-md wrap-break-word ${
                        isUser
                          ? "bg-light-primary text-light-on-primary rounded-2xl rounded-tr-sm"
                          : "bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl rounded-tl-sm shadow-sm text-light-on-surface"
                      }`}
                    >
                      {isUser ? (
                        <p className="whitespace-pre-wrap">{msg.text}</p>
                      ) : (
                        <div
                          className="farmpal-markdown"
                          dangerouslySetInnerHTML={{
                            __html: renderMarkdown(msg.text),
                          }}
                        />
                      )}
                    </div>

                    {/* AI Message Actions */}
                    {!isUser && (
                      <div className="flex items-center gap-2 px-1">
                        <button
                          type="button"
                          onClick={() => speakMessage(msg.text, msg.id)}
                          title={isSpeaking ? "Stop reading" : "Read aloud"}
                          aria-label={
                            isSpeaking ? "Stop reading" : "Read aloud"
                          }
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-label-sm transition-colors ${
                            isSpeaking
                              ? "bg-light-secondary-container text-light-primary"
                              : "text-light-on-surface-variant hover:bg-light-secondary-container hover:text-light-primary"
                          }`}
                        >
                          <Icon
                            name={isSpeaking ? "stop_circle" : "volume_up"}
                            className="text-title-md"
                          />

                          {isSpeaking ? "Stop" : "Read aloud"}
                        </button>

                        <button
                          type="button"
                          title="Copy response"
                          aria-label="Copy response"
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(msg.text);
                            } catch {
                              setError("Unable to copy the response.");
                            }
                          }}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-secondary-container hover:text-light-primary transition-colors"
                        >
                          <Icon name="content_copy" className="text-title-md" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* User Avatar */}
                  {isUser && (
                    <div className="hidden sm:flex w-9 h-9 rounded-full bg-light-secondary-container text-light-primary items-center justify-center shrink-0">
                      <Icon name="person" className="text-title-lg" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* AI Loading State */}
          {isLoading && (
            <div className="flex items-start gap-3 mt-6" role="status">
              <div className="w-9 h-9 rounded-full bg-light-primary text-white flex items-center justify-center shrink-0">
                <Icon name="eco" className="text-title-lg" />
              </div>

              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl rounded-tl-sm px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    {[0, 1, 2].map((dot) => (
                      <span
                        key={dot}
                        className="w-2 h-2 bg-light-primary-container rounded-full animate-bounce"
                        style={{
                          animationDelay: `${dot * 150}ms`,
                        }}
                      />
                    ))}
                  </div>

                  <span className="text-body-sm text-light-on-surface-variant">
                    FarmPal is thinking...
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Message Composer */}
      <footer className="shrink-0 ">
        <div className="max-w-4xl mx-auto px-3 md:px-6 py-3 md:py-4">
          {/* Error Feedback */}
          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 mb-3 px-3 py-2.5 rounded-md bg-light-error-container text-light-on-error-container text-body-sm"
            >
              <Icon name="error" className="shrink-0" />

              <p className="flex-1">{error}</p>

              <button
                type="button"
                aria-label="Dismiss error"
                onClick={() => setError("")}
                className="flex items-center justify-center shrink-0"
              >
                <Icon name="close" />
              </button>
            </div>
          )}

          {/* Voice Recording Feedback */}
          {isListening && (
            <div
              role="status"
              className="flex items-center gap-2 mb-3 text-body-sm text-light-primary"
            >
              <span className="w-2.5 h-2.5 bg-leaf-lime rounded-full animate-pulse" />
              Listening to your question...
            </div>
          )}

          <form
            onSubmit={sendText}
            className="flex items-end gap-1.5 sm:gap-2 w-full max-w-3xl mx-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-[28px] p-1.5 sm:p-2 shadow-lg focus-within:border-light-primary focus-within:ring-1 focus-within:ring-light-primary transition-all duration-200"
          >
            {/* Hidden Image Input */}
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={submitImage}
            />

            {/* Image Upload */}
            <button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              disabled={isLoading || isListening}
              title="Upload image — maximum 2 MB"
              aria-label="Upload image"
              className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center bg-light-surface-container-low text-light-primary hover:bg-light-secondary-container transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Icon name="add_photo_alternate" className="text-xl" />
            </button>

            {/* Text Input */}
            <textarea
              ref={inputRef}
              rows={1}
              aria-label="Ask FarmPal a question"
              placeholder="Ask FarmPal anything..."
              value={typedQuestion}
              onChange={(e) => setTypedQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" &&
                  !e.shiftKey &&
                  !e.nativeEvent.isComposing
                ) {
                  e.preventDefault();

                  if (!isLoading && !isListening) {
                    e.currentTarget.form.requestSubmit();
                  }
                }
              }}
              className="flex-1 min-w-0 min-h-10 max-h-32 field-sizing-content bg-transparent text-base text-light-on-surface placeholder:text-light-outline resize-none outline-none border-0 focus:ring-0 px-1 py-2 overflow-y-auto"
            />

            {/* Voice Input */}
            <button
              type="button"
              onClick={startVoice}
              disabled={isLoading}
              title={isListening ? "Stop listening" : "Voice input"}
              aria-label={isListening ? "Stop listening" : "Voice input"}
              className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                isListening
                  ? "bg-light-primary text-white animate-pulse"
                  : "text-light-primary hover:bg-light-secondary-container"
              }`}
            >
              <Icon
                name={isListening ? "mic_off" : "mic"}
                className="text-xl"
              />
            </button>

            {/* Send Button */}
            <button
              type="submit"
              title="Send message"
              aria-label="Send message"
              disabled={!typedQuestion.trim() || isLoading || isListening}
              className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Icon name="arrow_upward" className="text-2xl" />
            </button>
          </form>

          {/* Disclaimer */}
          <p className="text-center text-[11px] md:text-label-sm text-light-outline mt-3">
            FarmPal can make mistakes. Verify important agricultural advice.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Chat;
