# Programa para pasar de Decimal a Binario
# Esto lo copia Juank y lo comparte gratis.

def binario(decimal):
    binario = ""
    while decimal // 2 != 0:
        binario = str(decimal % 2) + binario
        decimal = decimal // 2
    return str(decimal) + binario

num = int(input("Introduce el Número decimal, para convertir a Binario:  "))
print(binario(num))
