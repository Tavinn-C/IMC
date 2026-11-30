import { useState } from "react";
import { calcularImc} from "../utils/imc"

export function CalculoImc() {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [imc, setImc] = useState<number | null>(null);

  function handleCalcular() {
    const resultado = calcularImc(parseFloat(peso), parseFloat(altura));
    if (resultado === null) {
      console.error("Digite os valores solicitados");
      return;
    }
    setImc(resultado);
  }

  return(
              <div className="bg-[#0F172A]">
                  <h1 className="text-[#E2E8F0] text-5xl text-center h-20 font-[Arial]">
                      Calculadora
                  </h1>
                  <p className="text-[#E2E8F0] text-center text-2xl">
                      Descubra seu índice de Massa Corporal e veja em qual categoria 
                      <br/>
                      você se encontra
                  </p>
      
              <div className="bg-[#111827] text-[#E2E8F0] border-2 border-[#1E293B]">
                  <h3>
                      Peso
                  </h3>
                  <input
                  id = "peso"
                  type="number"
                  value={peso}
                  placeholder="Ex: 70"
                  className="border-2 border-[#334155] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  onChange={(e) => setPeso(e.target.value)}
                  
                  />
      
                  <h3>
                      Altura(m)
                  </h3>
                  <input
                  id="altura"
                  type="number"
                  placeholder="Ex: 1.75"
                  className="border-2 border-[#334155] appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
      
                  <button type="button" onClick={() => alert("clicou")}>Calcular</button>
      
              </div>
      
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