export default function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-[1340px] px-5 sm:px-8 lg:px-10 ${className}`}>
      {children}
    </div>
  );
}
