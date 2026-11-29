export default function IMC(){
    return(
        <div className="bg-[#0F172A]">
            <h1 className="text-[#E2E8F0] text-5xl text-center h-20 font-[Arial]">
                Calculadora IMC 
            </h1>
            <p className="text-[#E2E8F0] text-center text-2xl">
                Descubra seu índice de Massa Corporal e veja em qual categoria 
                <br/>
                você se encontra
            </p>

        <div className="bg-[#1E293B]">
            <h3>
                Peso
            </h3>
            <input
            id = "peso"
            type="text"
            placeholder="Ex: 70"
            />

            <h3>
                Altura(m)
            </h3>
            <input
            id="altura"
            type="text"
            placeholder="Ex: 1.75"
            />
        </div>

        <button
        onClick="valorT()"
        >
            Calcular
        </button>

        <div>
            <h2>
                Seu IMC
            </h2>
            <h1>
                0.00
                <p>
                    kg/m²
                </p>
            </h1>
            <p>
                Preencha seus dados e clique 
                <br/>
                em calcular para ver o resultado
            </p>
        </div>

        <div>
            <h2>
                Classificação do IMC
            </h2>
            <ul>
                <li>18,5</li> <p> Abaico do peso</p>
                <li>18,5 - 24,9</li><p>Peso normal</p>
                <li>25,0 - 29,9</li><p>Sobrepeso</p>
                <li>30,0 - 34,9</li><p>Obesidade Grau I</p>
                <li>35,0 - 39,9</li><p>Obesidade Grau II</p>
                <li>40,0</li><p>Obesidade Grau III</p>
            </ul>
        </div>

        </div>
    )
}

function valorT (){
    const p = parseFloat(document.getElementById("peso").value);
    const a = parseFloat(document.getElementById("altura").value);

    if (!p || !a){
        console.error("Digite um peso e altura validos");
        return;
    }

    const resultado = p / (a*a);
    console.log(resultado)
}
