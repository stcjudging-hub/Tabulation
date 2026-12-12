import { Upload, X } from 'lucide-react';

// Optional institution logo. Shows a neutral placeholder (never any default logo).
export default function InstitutionLogoUpload({ value, onPick, onClear, inputRef, error }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex min-h-[44px] flex-1 items-center gap-3 rounded-sm border border-dashed border-[#BBCABB] bg-[#FBFCF9] p-3 text-left transition-colors hover:border-[#1B4332]"
        >
          {value ? (
            <img src={value} alt="Institution logo preview" className="h-10 w-10 shrink-0 rounded-sm border border-[#E1E8DE] object-cover" />
          ) : (
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#E1E8DE] bg-[#F3F6F1]">
              <Upload size={16} className="text-[#6C7A71]" aria-hidden="true" />
            </span>
          )}
          <span className="min-w-0">
            <span className="block text-sm font-medium text-[#14201A]">{value ? 'Replace logo' : 'Upload logo'}</span>
            <span className="block text-xs text-[#6C7A71]">PNG, JPG or WebP · resized to 300×300</span>
          </span>
        </button>
        {value && (
          <button type="button" onClick={onClear} aria-label="Remove logo" className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#BBCABB] text-[#4B5A4D] hover:bg-[#F3F6F1]">
            <X size={16} />
          </button>
        )}
      </div>
      <input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={onPick} />
      {error && <p role="alert" className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
