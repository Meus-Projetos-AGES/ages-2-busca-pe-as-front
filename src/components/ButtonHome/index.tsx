interface ButtonProps extends React.HTMLProps<HTMLButtonElement> {
    isFluid?: boolean;
    customClass?: string;
    icon?: string;  
  }
  
  export default function Button({
    isFluid = false,
    disabled = false,
    children,
    onClick,
    customClass = "",
    icon,  
  }: ButtonProps) {
    return (
        <button
          className={`bg-amber-500 text-white text-xl font-poppins border-none rounded-3xl  ${
            isFluid ? "w-full" : "w-auto"
          } p-10 ${customClass}`}  
          onClick={onClick}
          disabled={disabled}
        >
          <div className="flex flex-col items-center">
            {/* Renderiza o ícone, se ele for passado */}
            {icon && <img src={icon} alt="icon" className="ml-6 mr-6 mb-6 w-24 h-24" />}
            {/* Renderiza o texto (children) */}
            {children}
          </div>
        </button>
      );
  }
  