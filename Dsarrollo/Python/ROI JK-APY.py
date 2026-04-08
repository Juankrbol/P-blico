# Este es un ejeercicio de Juank, en el curso de la U. Javeriana
# trata de hacer un cálculo del retorno de la inversión (ROI) = Valor Futuro, dado unos datos
# se recibe monto invertido = Capital Inicial = CI
# se recibe taza anual pactada = APY = TI (Taza de Interés anual)
# se recibe la cantidad de años del ahorro en la entidad = tiempo

CI = float(input("Digite por favor el Capital Inicial o monto que ahorra: "))
TIA = float(input("Por favor ahora digite la taza de interés anual, pactada o negociada con la entidad"))
tiempo = int(input("Finalmente digite la cantidad de años que el dinero estará guardado"))

valor_futuro = (CI*(1+TIA/100)**tiempo)

print("El valor que retorna la inversión inicial, es de $"+str(valor_futuro)+", luego de "+str(tiempo)+" años, a una taza del "+str(TIA)+" % anual")

