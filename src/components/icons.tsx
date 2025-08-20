export const RiyadhLandmarkIcon = ({
  className = "w-6 h-6",
}: {
  className?: string;
}) => (
  <svg className={className} viewBox="0 0 120 120" fill="none">
    {/* Kingdom Centre Tower silhouette */}
    <path
      d="M50 20 L70 20 L75 30 L75 80 L85 90 L85 100 L35 100 L35 90 L45 80 L45 30 Z"
      fill="currentColor"
      opacity="0.8"
    />
    {/* Distinctive arch */}
    <ellipse
      cx="60"
      cy="55"
      rx="15"
      ry="25"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
    />
  </svg>
);

export const TraditionalBuildingIcon = ({
  className = "w-6 h-6",
}: {
  className?: string;
}) => (
  <svg className={className} viewBox="0 0 100 100" fill="none">
    {/* Traditional Saudi architecture */}
    <rect x="20" y="60" width="60" height="35" fill="currentColor" rx="3" />
    <rect x="30" y="70" width="10" height="15" fill="white" rx="2" />
    <rect x="45" y="70" width="10" height="15" fill="white" rx="2" />
    <rect x="60" y="70" width="10" height="15" fill="white" rx="2" />
    {/* Traditional roof */}
    <path d="M15 60 L50 30 L85 60 Z" fill="currentColor" opacity="0.9" />
    {/* Decorative elements */}
    <circle cx="50" cy="45" r="3" fill="white" />
  </svg>
);

export const PalmTreeIcon = ({
  className = "w-6 h-6",
}: {
  className?: string;
}) => (
  <svg className={className} viewBox="0 0 80 80" fill="none">
    {/* Palm tree trunk */}
    <rect x="37" y="50" width="6" height="25" fill="#8B4513" rx="3" />
    {/* Palm fronds */}
    <path
      d="M40 50 Q30 35 20 30"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M40 50 Q50 35 60 30"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M40 50 Q25 40 15 45"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M40 50 Q55 40 65 45"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M40 50 Q40 30 40 20"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

export const MosqueIcon = ({
  className = "w-6 h-6",
}: {
  className?: string;
}) => (
  <svg className={className} viewBox="0 0 100 100" fill="none">
    {/* Main building */}
    <rect x="25" y="50" width="50" height="30" fill="currentColor" rx="5" />
    {/* Dome */}
    <ellipse
      cx="50"
      cy="50"
      rx="25"
      ry="15"
      fill="currentColor"
      opacity="0.8"
    />
    {/* Minaret */}
    <rect x="20" y="25" width="8" height="40" fill="currentColor" rx="2" />
    <ellipse cx="24" cy="25" rx="4" ry="3" fill="currentColor" />
    {/* Crescent */}
    <path
      d="M22 20 Q26 15 24 12"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
  </svg>
);

export const DesertIcon = ({
  className = "w-6 h-6",
}: {
  className?: string;
}) => (
  <svg className={className} viewBox="0 0 120 80" fill="none">
    {/* Sand dunes */}
    <path
      d="M0 60 Q30 40 60 50 Q90 35 120 45 L120 80 L0 80 Z"
      fill="currentColor"
      opacity="0.6"
    />
    <path
      d="M0 65 Q40 45 80 55 Q100 50 120 55 L120 80 L0 80 Z"
      fill="currentColor"
      opacity="0.8"
    />
    {/* Sun */}
    <circle cx="90" cy="25" r="12" fill="currentColor" opacity="0.5" />
  </svg>
);

export const CamelIcon = ({
  className = "w-6 h-6",
}: {
  className?: string;
}) => (
  <svg className={className} viewBox="0 0 120 80" fill="none">
    {/* Camel silhouette */}
    <path
      d="M20 60 L25 50 Q30 45 35 50 Q45 40 55 45 Q65 35 75 40 L85 45 Q90 50 95 55 L100 60 L95 70 L85 65 L80 70 L70 65 L60 70 L50 65 L40 70 L30 65 L20 70 Z"
      fill="currentColor"
      opacity="0.7"
    />
    {/* Hump */}
    <ellipse cx="65" cy="40" rx="15" ry="8" fill="currentColor" opacity="0.8" />
  </svg>
);

export const ChatBubbleIcon = ({
  className = "w-6 h-6",
}: {
  className?: string;
}) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path
      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SparkleIcon = ({
  className = "w-6 h-6",
}: {
  className?: string;
}) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
      fill="currentColor"
    />
  </svg>
);

export const SendIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const LoadingIcon = ({
  className = "w-6 h-6",
}: {
  className?: string;
}) => (
  <svg className={className} viewBox="0 0 24 24">
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
      fill="none"
    />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
  </svg>
);
