
import { useState } from "react";
import useFetch from "../hooks/useFetch";
import Alert from "../components/Alert";

const popularTopics = [
  "Maize",
  "Poultry",
  "Cassava",
  "Soil health",
  "Livestock",
  "Farm management",
];

const popularLanguages = [
  "English",
  "Yoruba",
  "Igbo",
  "Hausa",
  "Pidgin",
];

const Icon = ({ name, className = "" }) => (
  <span
    aria-hidden="true"
    className={`material-symbols-outlined ${className}`}
  >
    {name}
  </span>
);

// Generate avatar initials from the expert's name
const getInitials = (name = "") => {
  return (
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("") || "EX"
  );
};

// Safely normalize expertise and language values
const normalizeList = (value) => {
  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

// Only allow supported WhatsApp destinations
const getWhatsAppLink = (link) => {
  try {
    const url = new URL(link);

    const allowedHosts = [
      "wa.me",
      "api.whatsapp.com",
      "web.whatsapp.com",
      "www.whatsapp.com",
    ];

    if (
      url.protocol === "https:" &&
      allowedHosts.includes(url.hostname)
    ) {
      return url.href;
    }

    return null;
  } catch {
    return null;
  }
};

// Reusable expert profile card
const ExpertCard = ({ expert }) => {
  const expertise = normalizeList(expert.expertise);
  const languages = normalizeList(expert.languages);
  const whatsappLink = getWhatsAppLink(expert.whatsappLink);

  return (
    <article className="group flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 hover:border-light-primary/50 hover:shadow-md transition-all duration-200">

      {/* Expert Profile */}
      <div className="flex items-center gap-3">

        <div className="w-14 h-14 shrink-0 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center font-headline text-xl font-bold">
          {getInitials(expert.name)}
        </div>

        <div className="min-w-0">

          <h3 className="font-headline text-title-lg text-light-on-surface capitalize wrap-break-word">
            {expert.name || "Agricultural expert"}
          </h3>

          <p className="text-body-sm text-light-secondary">
            Agricultural expert
          </p>

        </div>

      </div>

      <div className="border-t border-light-outline-variant/60 my-4" />

      {/* Expertise */}
      <div className="mb-4">

        <div className="flex items-center gap-2 mb-2">

          <Icon
            name="agriculture"
            className="text-lg text-light-secondary"
          />

          <h4 className="text-label-sm font-semibold uppercase tracking-wide text-light-on-surface-variant">
            Areas of expertise
          </h4>

        </div>

        <div className="flex flex-wrap gap-1.5">

          {expertise.length > 0 ? (
            expertise.map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="px-3 py-1.5 rounded-full bg-light-surface-container-low text-light-primary text-label-sm capitalize"
              >
                {item}
              </span>
            ))
          ) : (
            <p className="text-body-sm text-light-outline">
              Not specified
            </p>
          )}

        </div>

      </div>

      {/* Languages */}
      <div className="mb-5">

        <div className="flex items-center gap-2 mb-1.5">

          <Icon
            name="translate"
            className="text-lg text-light-secondary"
          />

          <h4 className="text-label-sm font-semibold uppercase tracking-wide text-light-on-surface-variant">
            Languages spoken
          </h4>

        </div>

        <p className="text-body-sm text-light-on-surface-variant capitalize">
          {languages.length
            ? languages.join(", ")
            : "Not specified"}
        </p>

      </div>

      {/* Contact Action */}
      <div className="mt-auto pt-2">

        {whatsappLink ? (
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Message ${expert.name} on WhatsApp`}
            className="w-full flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-4 py-3 font-label text-label-lg hover:bg-light-primary-container transition-colors"
          >

            <Icon
              name="chat"
              className="text-xl"
            />

            Message on WhatsApp

            <Icon
              name="open_in_new"
              className="text-base ml-auto"
            />

          </a>
        ) : (
          <div className="flex items-center justify-center gap-2 rounded-full bg-light-surface-container text-light-outline px-4 py-3 text-body-sm">

            <Icon
              name="chat_bubble_outline"
              className="text-lg"
            />

            WhatsApp unavailable

          </div>
        )}

      </div>

    </article>
  );
};

// Loading placeholder
const ExpertSkeleton = () => (
  <div
    aria-hidden="true"
    className="animate-pulse bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5"
  >

    <div className="flex items-center gap-3">

      <div className="w-14 h-14 rounded-full bg-light-surface-container-high" />

      <div className="flex-1 space-y-2">

        <div className="h-4 w-3/4 rounded bg-light-surface-container-high" />

        <div className="h-3 w-1/2 rounded bg-light-surface-container-high" />

      </div>

    </div>

    <div className="border-t border-light-outline-variant/50 my-5" />

    <div className="h-3 w-1/3 rounded bg-light-surface-container-high mb-3" />

    <div className="flex gap-2 mb-5">

      <div className="h-7 w-20 rounded-full bg-light-surface-container-high" />

      <div className="h-7 w-24 rounded-full bg-light-surface-container-high" />

    </div>

    <div className="h-3 w-1/3 rounded bg-light-surface-container-high mb-3" />

    <div className="h-4 w-2/3 rounded bg-light-surface-container-high mb-6" />

    <div className="h-11 rounded-full bg-light-surface-container-high" />

  </div>
);

const CallExpertForm = () => {
  const [formData, setFormData] = useState({
    topic: "",
    language: "",
  });

  const [experts, setExperts] = useState([]);
  const [alertInfo, setAlertInfo] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [lastSearch, setLastSearch] = useState(null);

  const { request, loading } = useFetch();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const selectTopic = (topic) => {
    setFormData((previous) => ({
      ...previous,
      topic,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setAlertInfo(null);

    const payload = {
      topic: formData.topic.trim(),
      language: formData.language.trim(),
    };

    if (!payload.topic || !payload.language) {
      setAlertInfo({
        message: "Please enter a topic and preferred language.",
        type: "error",
      });

      return;
    }

    setExperts([]);
    setHasSearched(false);

    try {
      const res = await request(
        "/contact",
        "POST",
        payload
      );

      if (!Array.isArray(res?.experts)) {
        throw new Error("Invalid expert search response.");
      }

      setExperts(res.experts);
      setLastSearch(payload);
      setHasSearched(true);

      if (res.experts.length > 0) {
        setAlertInfo({
          message:
            res.message ||
            `${res.experts.length} matching expert(s) found.`,
          type: "success",
        });
      }

    } catch (err) {
      setAlertInfo({
        message:
          err.response?.data?.message ||
          err.message ||
          "Unable to find experts. Please try again.",
        type: "error",
      });
    }
  };

  const resetSearch = () => {
    setFormData({
      topic: "",
      language: "",
    });

    setExperts([]);
    setHasSearched(false);
    setLastSearch(null);
    setAlertInfo(null);
  };

  return (
    <main className="min-h-[calc(100dvh-5rem)] bg-light-surface font-body text-light-on-surface">

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-10">

        {/* Page Header */}
        <header className="mb-8">

          <div className="inline-flex items-center gap-2 rounded-full bg-light-secondary-container text-light-primary px-3 py-1.5 mb-4">

            <Icon
              name="support_agent"
              className="text-lg"
            />

            <span className="text-label-sm font-semibold">
              Agricultural Expert Network
            </span>

          </div>

          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">

            Connect with an{" "}

            <span className="text-light-primary-container">
              expert.
            </span>

          </h1>

          <p className="text-body-md text-light-on-surface-variant max-w-2xl mt-2">
            Get personalized agricultural guidance from
            professionals who understand your farming needs.
          </p>

        </header>

        {/* Alert */}
        {alertInfo && (
          <div className="mb-5">

            <Alert
              message={alertInfo.message}
              type={alertInfo.type}
              onClose={() => setAlertInfo(null)}
              autoHideDuration={5000}
            />

          </div>
        )}

        {/* Expert Search */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 md:p-6 mb-8">

          <div className="flex items-center gap-3 mb-5">

            <div className="w-11 h-11 rounded-md bg-light-secondary-container text-light-primary flex items-center justify-center">

              <Icon
                name="person_search"
                className="text-2xl"
              />

            </div>

            <div>

              <h2 className="font-headline text-title-lg text-light-on-surface">
                Find the right expert
              </h2>

              <p className="text-body-sm text-light-on-surface-variant">
                Search by expertise and preferred language.
              </p>

            </div>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1fr_1fr_auto] gap-4 items-end">

              {/* Topic */}
              <div className="space-y-1.5">

                <label
                  htmlFor="topic"
                  className="block text-label-lg text-light-on-surface"
                >
                  Topic or crop
                </label>

                <div className="flex items-center gap-3 rounded-md border border-light-outline-variant bg-light-surface px-3.5 focus-within:border-light-primary focus-within:ring-1 focus-within:ring-light-primary transition-colors">

                  <Icon
                    name="agriculture"
                    className="text-xl text-light-secondary"
                  />

                  <input
                    type="text"
                    id="topic"
                    name="topic"
                    list="expert-topics"
                    placeholder="e.g. Poultry, Maize"
                    value={formData.topic}
                    onChange={handleChange}
                    required
                    className="w-full min-w-0 bg-transparent py-3 outline-none text-body-md placeholder:text-light-outline"
                  />

                  <datalist id="expert-topics">
                    {popularTopics.map((topic) => (
                      <option key={topic} value={topic} />
                    ))}
                  </datalist>

                </div>

              </div>

              {/* Language */}
              <div className="space-y-1.5">

                <label
                  htmlFor="language"
                  className="block text-label-lg text-light-on-surface"
                >
                  Preferred language
                </label>

                <div className="flex items-center gap-3 rounded-md border border-light-outline-variant bg-light-surface px-3.5 focus-within:border-light-primary focus-within:ring-1 focus-within:ring-light-primary transition-colors">

                  <Icon
                    name="translate"
                    className="text-xl text-light-secondary"
                  />

                  <input
                    type="text"
                    id="language"
                    name="language"
                    list="expert-languages"
                    placeholder="e.g. English, Yoruba"
                    value={formData.language}
                    onChange={handleChange}
                    required
                    className="w-full min-w-0 bg-transparent py-3 outline-none text-body-md placeholder:text-light-outline"
                  />

                  <datalist id="expert-languages">
                    {popularLanguages.map((language) => (
                      <option
                        key={language}
                        value={language}
                      />
                    ))}
                  </datalist>

                </div>

              </div>

              {/* Search Button */}
              <button
                type="submit"
                disabled={loading}
                className="md:col-span-2 xl:col-span-1 flex items-center justify-center gap-2 bg-light-primary text-light-on-primary rounded-full px-6 py-3 font-label text-label-lg hover:bg-light-primary-container transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >

                <Icon
                  name={loading ? "progress_activity" : "search"}
                  className={`text-xl ${
                    loading ? "animate-spin" : ""
                  }`}
                />

                {loading ? "Searching..." : "Find experts"}

              </button>

            </div>

            {/* Popular Topics */}
            <div className="flex flex-wrap items-center gap-2 mt-5">

              <span className="text-body-sm text-light-outline mr-1">
                Popular topics:
              </span>

              {popularTopics.map((topic) => {
                const isSelected =
                  formData.topic.toLowerCase() ===
                  topic.toLowerCase();

                return (
                  <button
                    key={topic}
                    type="button"
                    disabled={loading}
                    onClick={() => selectTopic(topic)}
                    aria-pressed={isSelected}
                    className={`px-3 py-1.5 rounded-full text-label-sm border transition-colors disabled:opacity-50 ${
                      isSelected
                        ? "bg-light-secondary-container border-light-primary/30 text-light-primary"
                        : "bg-light-surface-container-low border-transparent text-light-secondary hover:border-light-outline-variant hover:bg-light-secondary-container"
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}

            </div>

          </form>

        </section>

        {/* Expert Results */}
        <section
          aria-labelledby="expert-results-heading"
          aria-busy={loading}
        >

          {/* Results Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">

            <div>

              <h2
                id="expert-results-heading"
                className="font-headline text-headline-md text-light-on-surface"
              >
                {hasSearched
                  ? "Matching experts"
                  : "Expert discovery"}
              </h2>

              {hasSearched && lastSearch && (
                <p className="text-body-sm text-light-on-surface-variant mt-1">

                  Results for{" "}

                  <span className="font-semibold capitalize">
                    {lastSearch.topic}
                  </span>

                  {" "}in{" "}

                  <span className="font-semibold capitalize">
                    {lastSearch.language}
                  </span>

                </p>
              )}

            </div>

            {hasSearched && !loading && (
              <div className="flex items-center gap-3">

                <span className="text-body-sm text-light-secondary">
                  {experts.length}{" "}
                  {experts.length === 1 ? "expert" : "experts"} found
                </span>

                <button
                  type="button"
                  onClick={resetSearch}
                  className="inline-flex items-center gap-1 text-label-sm text-light-primary hover:underline"
                >

                  <Icon
                    name="restart_alt"
                    className="text-lg"
                  />

                  Clear search

                </button>

              </div>
            )}

          </div>

          {/* Loading State */}
          {loading && (
            <>

              <p
                role="status"
                className="sr-only"
              >
                Searching for matching experts...
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

                {Array.from({ length: 3 }, (_, index) => (
                  <ExpertSkeleton key={index} />
                ))}

              </div>

            </>
          )}

          {/* Initial State */}
          {!loading && !hasSearched && (
            <div className="border border-dashed border-light-outline-variant rounded-xl bg-light-surface-container-low px-5 py-12 md:py-16 text-center">

              <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center">

                <Icon
                  name="connect_without_contact"
                  className="text-5xl"
                />

              </div>

              <h3 className="font-headline text-headline-md text-light-on-surface mb-2">
                Expert guidance starts here
              </h3>

              <p className="max-w-md mx-auto text-body-md text-light-on-surface-variant">
                Enter a farming topic and your preferred
                language above to discover experts who
                can assist you.
              </p>

            </div>
          )}

          {/* No Results */}
          {!loading &&
            hasSearched &&
            experts.length === 0 && (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl px-5 py-12 text-center">

                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-light-surface-container text-light-secondary flex items-center justify-center">

                  <Icon
                    name="person_search"
                    className="text-4xl"
                  />

                </div>

                <h3 className="font-headline text-title-lg mb-2">
                  No matching experts found
                </h3>

                <p className="text-body-md text-light-on-surface-variant max-w-md mx-auto">
                  Try searching for a broader agricultural
                  topic or another language you understand.
                </p>

                <button
                  type="button"
                  onClick={resetSearch}
                  className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 rounded-full border border-light-primary text-light-primary text-label-lg hover:bg-light-secondary-container transition-colors"
                >

                  <Icon
                    name="refresh"
                    className="text-lg"
                  />

                  Start a new search

                </button>

              </div>
            )}

          {/* Expert Cards */}
          {!loading &&
            hasSearched &&
            experts.length > 0 && (
              <div
                aria-live="polite"
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5"
              >

                {experts.map((expert, index) => (
                  <ExpertCard
                    key={expert.id || expert._id || index}
                    expert={expert}
                  />
                ))}

              </div>
            )}

        </section>

        {/* Information Banner */}
        <aside className="mt-8 flex items-start gap-3 bg-light-secondary-container/50 rounded-lg border border-light-outline-variant/50 p-4 md:p-5">

          <div className="w-10 h-10 shrink-0 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center">

            <Icon
              name="info"
              className="text-xl"
            />

          </div>

          <div>

            <h3 className="font-semibold text-title-md text-light-primary mb-1">
              How expert consultation works
            </h3>

            <p className="text-body-sm text-light-on-surface-variant">
              Search for an expert based on your farming
              needs. When you find a suitable professional,
              use the WhatsApp button to contact them
              directly. Response times may vary depending
              on their availability. Avoid sharing sensitive
              personal or financial information.
            </p>

          </div>

        </aside>

      </div>

    </main>
  );
};

export default CallExpertForm;
