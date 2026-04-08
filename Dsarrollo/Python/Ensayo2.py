#programa por Juank

print("***************************************************************************")
print("*                        Programa para determinar Si un email digitado es correcto                      *")
print("*************************************************************************** \n")

Cont=0
Em=input("Por favor introduce una dirección Email ")
for i in range(len(Em)):
	if (i=="." and i=="@"):
		Cont = Cont+1 
if Cont>1: 
	print("Este es un Email válido ") 
else:
	print("Este Email no es válido, por favor intente de nuevo ") 
