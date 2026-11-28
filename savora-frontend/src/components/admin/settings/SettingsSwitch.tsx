interface SettingsSwitchProps {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function SettingsSwitch({
  id,
  label,
  description,
  checked,
  onChange,
}: SettingsSwitchProps) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-2xl bg-[#F5F0E5]/70 border border-[#A3937D]/25 px-4 py-3.5">
      <div className="min-w-0">
        <label
          htmlFor={id}
          className="block text-sm font-semibold text-[#241811] cursor-pointer"
        >
          {label}
        </label>
        <p className="text-xs text-[#241811]/65 mt-0.5 leading-relaxed">
          {description}
        </p>
      </div>

      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors mt-0.5 focus:outline-none focus:ring-2 focus:ring-[#D99A32]/40 ${
          checked
            ? "bg-[#241811] border-[#241811]"
            : "bg-[#E6DEC8] border-[#A3937D]/50"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full transition-transform ${
            checked
              ? "translate-x-6 bg-[#D99A32]"
              : "translate-x-1 bg-[#FAF7F0]"
          }`}
        />
      </button>
    </div>
  );
}

export default SettingsSwitch;
