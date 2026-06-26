const Spinner = ({ label = "Loading..." }) => (
  <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 text-stone-600">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600" />
    <p className="text-sm font-medium">{label}</p>
  </div>
);

export default Spinner;
