import { useState, useEffect, useRef } from "react";
import useFetch from "../hooks/useFetch";
import Alert from "../components/Alert";
import { marked } from "marked";
import DOMPurify from "dompurify";
import useAuth from "../context/useAuth";

// Reusable Material Symbols icon
const Icon = ({ name, className = "" }) => (
  <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>
    {name}
  </span>
);

// Select an icon based on the weather condition
const getWeatherIcon = (weather = "") => {
  const condition = String(weather).toLowerCase();

  if (condition.includes("thunder")) return "thunderstorm";

  if (condition.includes("rain") || condition.includes("drizzle")) {
    return "rainy";
  }

  if (
    condition.includes("partly") ||
    condition.includes("few clouds") ||
    condition.includes("scattered")
  ) {
    return "partly_cloudy_day";
  }

  if (condition.includes("cloud")) return "cloud";

  if (
    condition.includes("mist") ||
    condition.includes("fog") ||
    condition.includes("haze")
  ) {
    return "foggy";
  }

  if (condition.includes("snow")) return "ac_unit";

  if (condition.includes("clear") || condition.includes("sunny")) {
    return "sunny";
  }

  return "partly_cloudy_day";
};

// Reusable weather metric card
const WeatherMetric = ({ icon, label, value, unit }) => (
  <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 md:p-5">
    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center mb-3">
      <Icon name={icon} className="text-2xl" />
    </div>

    <p className="text-body-sm text-light-on-surface-variant mb-1">{label}</p>

    <p className="font-headline text-headline-md md:text-headline-lg text-light-primary capitalize wrap-break-word">
      {value ?? "—"}

      {value != null && unit && <span className="text-title-lg">{unit}</span>}
    </p>
  </div>
);

const WeatherRec = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [alertInfo, setAlertInfo] = useState(null);
  const [isLocating, setIsLocating] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchingRef = useRef(false);
  const initialFetchRef = useRef(false);

  const { request, loading } = useFetch();
  const { user } = useAuth();

  const isFetching = isLocating || loading;

  // Retrieve location and weather recommendations
  const fetchWeatherData = async () => {
    if (fetchingRef.current) return;

    setAlertInfo(null);

    if (!navigator.geolocation) {
      setAlertInfo({
        message: "Geolocation is not supported by your browser.",
        type: "error",
      });

      return;
    }

    fetchingRef.current = true;
    setIsLocating(true);

    try {
      // Convert geolocation into a promise
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        });
      });

      const { latitude, longitude } = position.coords;

      const data = await request("/farmpal/weather/recc", "POST", {
        lat: latitude,
        lon: longitude,
        name: user?.name,
      });

      if (!data || data.weather == null) {
        throw new Error("Invalid weather data received.");
      }

      setWeatherData(data);
      setLastUpdated(new Date());

      setAlertInfo({
        message: "Weather recommendations updated successfully!",
        type: "success",
      });
    } catch (err) {
      let errorMessage =
        err.response?.data?.error ||
        err.message ||
        "Unable to fetch weather recommendations.";

      // Handle geolocation errors
      if (err.code === 1) {
        errorMessage =
          "Location access denied. Please allow location access in your browser settings.";
      } else if (err.code === 2) {
        errorMessage =
          "Your location is currently unavailable. Please enable location services.";
      } else if (err.code === 3) {
        errorMessage = "Getting your location took too long. Please try again.";
      }

      setAlertInfo({
        message: errorMessage,
        type: "error",
      });

      console.error("Weather request error:", err);
    } finally {
      setIsLocating(false);
      fetchingRef.current = false;
    }
  };

  // Automatically fetch weather when the page opens
  useEffect(() => {
    if (initialFetchRef.current) return;

    initialFetchRef.current = true;
    fetchWeatherData();
  }, []);

  const handleCloseAlert = () => {
    setAlertInfo(null);
  };

  const formatTime = (date) => {
    if (!date) return "";

    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const renderMarkdown = (text) => DOMPurify.sanitize(marked.parse(text || ""));

  return (
    <main className="min-h-[calc(100dvh-5rem)] bg-light-surface font-body text-light-on-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Page Header */}
        <section className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-light-secondary-container text-light-primary text-label-sm mb-4">
            <Icon name="partly_cloudy_day" />
            Farm Weather Intelligence
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Weather &{" "}
                <span className="text-light-primary-container">
                  Farm Advisory
                </span>
              </h1>

              <p className="text-body-md md:text-body-lg text-light-on-surface-variant mt-2 max-w-xl">
                Plan your farm activities around local weather conditions and
                get personalized agricultural recommendations.
              </p>
            </div>

            {/* Refresh Weather Button */}
            <button
              type="button"
              onClick={fetchWeatherData}
              disabled={isFetching}
              className="inline-flex self-start lg:self-auto items-center justify-center gap-2 px-5 py-3 rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-primary-container transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed shrink-0"
            >
              <Icon
                name="refresh"
                className={`text-xl ${isFetching ? "animate-spin" : ""}`}
              />

              {isFetching ? "Updating weather..." : "Refresh weather"}
            </button>
          </div>
        </section>

        {/* Alert Feedback */}
        {alertInfo && (
          <div className="mb-6">
            <Alert
              message={alertInfo.message}
              type={alertInfo.type}
              onClose={handleCloseAlert}
              autoHideDuration={5000}
            />
          </div>
        )}

        {/* Loading Skeleton */}
        {isFetching && !weatherData && (
          <section role="status" className="space-y-5">
            <div className="bg-light-primary rounded-xl p-6 md:p-8 min-h-64 flex flex-col justify-between">
              <div className="h-4 w-40 rounded-full bg-white/20 animate-pulse" />

              <div className="flex items-center justify-between">
                <div className="space-y-4">
                  <div className="h-16 w-32 rounded-lg bg-white/20 animate-pulse" />
                  <div className="h-5 w-40 rounded-full bg-white/20 animate-pulse" />
                </div>

                <div className="w-24 h-24 rounded-full bg-white/20 animate-pulse" />
              </div>

              <div className="h-4 w-32 rounded-full bg-white/20 animate-pulse" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 space-y-3 animate-pulse"
                >
                  <div className="w-10 h-10 rounded-full bg-light-secondary-container" />
                  <div className="w-20 h-3 rounded-full bg-light-surface-container-high" />
                  <div className="w-16 h-7 rounded-md bg-light-surface-container-high" />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-2 py-4 text-light-primary text-body-md">
              <Icon name="progress_activity" className="animate-spin text-xl" />
              Getting your location and weather recommendations...
            </div>
          </section>
        )}

        {/* Weather Dashboard */}
        {weatherData && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Weather Overview */}
            <section className="xl:col-span-5 space-y-5">
              {/* Main Weather Card */}
              <div className="relative overflow-hidden rounded-xl bg-light-primary text-light-on-primary p-5 md:p-7">
                {/* Decorative Background */}
                <div
                  aria-hidden="true"
                  className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/5 pointer-events-none"
                />

                <div
                  aria-hidden="true"
                  className="absolute -bottom-24 -right-10 w-72 h-72 rounded-full bg-white/5 pointer-events-none"
                />

                <div className="relative z-10">
                  {/* Location */}
                  <div className="flex items-center justify-between gap-2 mb-8">
                    <div className="flex items-center gap-1.5 text-white/80 text-label-sm">
                      <Icon name="location_on" />

                      <span>Your current location</span>
                    </div>

                    <span className="text-label-sm bg-white/10 px-2.5 py-1 rounded-full">
                      Current weather
                    </span>
                  </div>

                  {/* Temperature and Weather Icon */}
                  <div className="flex items-center justify-between gap-3 mb-8">
                    <div className="min-w-0">
                      <div className="flex items-start">
                        <span className="font-headline text-6xl md:text-7xl font-bold tracking-tight">
                          {weatherData.temp ?? "—"}
                        </span>

                        {weatherData.temp != null && (
                          <span className="font-headline text-3xl md:text-4xl mt-1">
                            °C
                          </span>
                        )}
                      </div>

                      <h2 className="font-headline text-headline-md capitalize mt-2">
                        {weatherData.weather}
                      </h2>

                      <p className="text-body-sm text-white/70 mt-1">
                        Local weather overview
                      </p>
                    </div>

                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                      <Icon
                        name={getWeatherIcon(weatherData.weather)}
                        className="text-6xl md:text-7xl text-amber-300"
                      />
                    </div>
                  </div>

                  {/* Last Updated */}
                  <div className="flex items-center gap-2 pt-4 border-t border-white/20 text-white/80 text-label-sm">
                    <Icon name="schedule" />

                    {isFetching ? (
                      <span>Updating weather conditions...</span>
                    ) : (
                      <span>Last updated at {formatTime(lastUpdated)}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Weather Metrics */}
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <WeatherMetric
                  icon="device_thermostat"
                  label="Temperature"
                  value={weatherData.temp}
                  unit="°C"
                />

                <WeatherMetric
                  icon="water_drop"
                  label="Humidity"
                  value={weatherData.humidity}
                  unit="%"
                />

                {/* Weather Condition Card */}
                <div className="col-span-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 md:p-5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
                    <Icon
                      name={getWeatherIcon(weatherData.weather)}
                      className="text-2xl"
                    />
                  </div>

                  <div>
                    <p className="text-body-sm text-light-on-surface-variant">
                      Weather conditions
                    </p>

                    <h3 className="font-headline text-headline-md text-light-primary capitalize">
                      {weatherData.weather}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Location Information */}
              <div className="flex items-start gap-3 bg-light-surface-container-low border border-light-outline-variant rounded-lg p-4">
                <Icon
                  name="my_location"
                  className="text-light-primary text-xl shrink-0"
                />

                <div>
                  <h3 className="text-label-lg text-light-primary mb-1">
                    Location-based weather
                  </h3>

                  <p className="text-body-sm text-light-on-surface-variant">
                    Weather information is retrieved using your current
                    location. Refresh the page's weather data when you move to
                    another area.
                  </p>
                </div>
              </div>
            </section>

            {/* AI Recommendations */}
            <section className="xl:col-span-7">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden">
                {/* Recommendations Header */}
                <div className="flex items-center justify-between gap-3 p-4 md:p-6 border-b border-light-outline-variant">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 md:w-12 md:h-12 rounded-lg bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
                      <Icon name="agriculture" className="text-2xl" />
                    </div>

                    <div>
                      <h2 className="font-headline text-title-lg md:text-headline-md text-light-primary">
                        Farm Recommendations
                      </h2>

                      <p className="text-body-sm text-light-on-surface-variant">
                        Based on your local weather conditions
                      </p>
                    </div>
                  </div>

                  <div className="hidden sm:flex items-center gap-1.5 bg-light-secondary-container text-light-primary rounded-full px-3 py-1.5 text-label-sm shrink-0">
                    <Icon name="auto_awesome" />
                    AI Advisory
                  </div>
                </div>

                {/* Recommendations Content */}
                <div className="p-4 md:p-6 lg:p-8">
                  {weatherData.advice ? (
                    <div
                      className="farmpal-markdown text-body-md text-light-on-surface"
                      dangerouslySetInnerHTML={{
                        __html: renderMarkdown(weatherData.advice),
                      }}
                    />
                  ) : (
                    <div className="text-center py-10">
                      <Icon
                        name="description"
                        className="text-4xl text-light-outline mb-3"
                      />

                      <p className="text-body-md text-light-on-surface-variant">
                        No recommendations are available at the moment. Try
                        refreshing your weather data.
                      </p>
                    </div>
                  )}

                  {/* Advisory Disclaimer */}
                  <div className="flex items-start gap-3 bg-light-surface-container-low rounded-lg p-4 mt-6">
                    <Icon
                      name="info"
                      className="text-light-secondary text-xl shrink-0"
                    />

                    <p className="text-body-sm text-light-on-surface-variant">
                      These AI-generated recommendations are intended to support
                      your farm decisions. Consult an agricultural extension
                      officer before making important decisions.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Empty State */}
        {!isFetching && !weatherData && (
          <section className="max-w-lg mx-auto text-center py-12 md:py-20">
            <div className="w-24 h-24 mx-auto rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center mb-6">
              <Icon name="partly_cloudy_day" className="text-5xl" />
            </div>

            <h2 className="font-headline text-headline-md text-light-on-surface">
              Get weather advice for your farm
            </h2>

            <p className="text-body-md text-light-on-surface-variant mt-3 mb-6">
              Allow FarmPal to access your location to receive current weather
              conditions and recommendations for your farming activities.
            </p>

            <button
              type="button"
              onClick={fetchWeatherData}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-primary-container transition-colors"
            >
              <Icon name="my_location" />
              Get my local weather
            </button>

            <div className="flex items-center justify-center gap-1.5 text-label-sm text-light-outline mt-5">
              <Icon name="location_on" />
              Location permission required
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default WeatherRec;
