
interface CheckboxProps {
  id: number;
  text_id: string;
  name_text: string;
  label: string;
}

export function CheckboxItem({ text_id, label, name_text }: CheckboxProps) {
  return (
    <div className="function-item flex items-center lg:gap-[20px] gap-[10px] cursor-pointer">
      <input
        id={text_id}
        type="checkbox"
        className="radio-input opacity-0 cursor-pointer"
        name={name_text}
      />
      <div className="radio-input-circle w-[20px] h-[20px] rounded-full border border-[#5D5BCF] cursor-pointer"></div>
      <label
        htmlFor={text_id}
        className="text-[#909090] lg:text-[14px] text-[12px] font-normal leading-[110%] cursor-pointer"
      >
        {label}
      </label>
    </div>
  );
}
