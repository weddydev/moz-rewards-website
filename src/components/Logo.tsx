/** Plain wordmark until the owner's logo files arrive */
export function Logo({ className = '' }: { className?: string }) {
  return <span className={`logo ${className}`}><i className="logo__glyph" aria-hidden />Moz Rewards</span>;
}
