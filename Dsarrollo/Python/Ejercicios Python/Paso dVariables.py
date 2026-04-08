#programa por Juank

print("***************************************************************************")
print("*      Programa para rotar números al siguiente       *")
print("*************************************************************************** \n")

x1 = int(input("Por favor digite un 1er primer número: "))
x2 = int(input("Por favor digite un 2do segundo número: "))
x3 = int(input("Por favor digite un 3er tercer número: ")) 

temp = x1
x1 = x3
x3 = x2
x2 = temp

print(str(x1)+", "+str(x2)+", "+str(x3))

