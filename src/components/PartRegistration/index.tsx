import '../../styles/globals.css'; 
import Input from '../Input';
import Dropdown from '../Dropdown';
import CloseIcon from '@mui/icons-material/Close';

interface PartRegistrationProps {
    partName: string;
    partPrice: number;
    partDescription: string;
    onDelete: () => void;
    onChangeInput: (e: string) => void;
}

//necessita implementação rota back
//provavelmente cada part sera um object, e o valor passado no json para o back na hora
//do cadastro sera apenas o ID da part para que seja feito a relaçao no banco
//confirmar com ages mais antigo
const typesOfParts = [
    "Porta Esquerda",
    "Porta Direita",
    "Parabrisa",
    "Retrovisor",
    "Capô"
];

export const PartRegistration = ({
    //partID
    partPrice,
    partDescription,
    onDelete,
    onChangeInput
}: PartRegistrationProps) => {
    return (
        <div 
            className="
                p-4 mx-auto rounded-lg bg-background
                hover:shadow-even
                border-[1px] border-gray-300
                transition-all duration-300 ease-in-out
                flex flex-col gap-4
                relative
                w-full
                br-5
            "
        >
            
            <CloseIcon 
                onClick={() => {onDelete(); }} 

                className="absolute top-2 right-2 cursor-pointer hover:text-red-600"
            />

            <p className="mb-2 text-primary text-lg font-bold">
                Informações da peça
            </p>

            <div className="flex gap-4 mr-20">
                <Dropdown 
                    description="Selecione o tipo da peça"
                    options={typesOfParts}
                    onOptionSelect={(e) => {
                      onChangeInput(e);
                    }}
                />
                <Input 
                    placeholder="R$ 180,00"
                    value={partPrice != 0 ? partPrice : ''}
                    name={'price'}
                    onChange={(e) => {
                      onChangeInput(e.target.value);
                    }}           
                />
                <Input 
                    placeholder="Observação"
                    value={partDescription} 
                    name={'description'}
                    onChange={(e) => {
                      onChangeInput(e.target.value);
                    }}               
                />
            </div>
        </div>
    );
};

export default PartRegistration;

