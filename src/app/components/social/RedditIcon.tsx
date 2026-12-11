type RedditIconProps = {
  className?: string;
};

const RedditIcon = ({ className }: RedditIconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 7.5c-4.8 0-8.5 2.2-8.5 5s3.7 5 8.5 5 8.5-2.2 8.5-5-3.7-5-8.5-5Z"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <path
      d="m14.1 7.7.9-4 3 .7"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="18.7" cy="4.3" r="1.2" fill="currentColor" />
    <circle cx="8.5" cy="11.5" r="1" fill="currentColor" />
    <circle cx="15.5" cy="11.5" r="1" fill="currentColor" />
    <path
      d="M9 14.3c.8.7 1.8 1 3 1s2.2-.3 3-1"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="3" cy="11.5" r="1.2" fill="currentColor" />
    <circle cx="21" cy="11.5" r="1.2" fill="currentColor" />
  </svg>
);

export default RedditIcon;
