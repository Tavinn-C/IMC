export function calcularImc(peso: number, altura: number): number | null {
    if(!peso || !altura ) return null; 
    return peso / (altura * altura)
}