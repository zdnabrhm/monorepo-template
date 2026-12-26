type ProductMarkProps = {
  className?: string;
};

export function ProductMark({ className }: ProductMarkProps) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 64 64">
      <path d="M4 56V8h12l12 12-10 10v26zm18-22L48 8h12v48H46V30L32 44z" />
    </svg>
  );
}
