#programa por Juank111  

print("***************************************************************************")
print("* Programa para determinar Si un email digitado es correcto               *")
print("*************************************************************************** \n")

ContPnto=0 
ContArroba=0

Em=input("Por favor introduce una dirección Email ")
for i in range(len(Em)):
	if (Em[i]=="@"): 
		ContPnto=ContPnto+1 
		ContArroba=ContArroba+1 
		arroba=True 

		
if (ContArroba==1 and ContPnto>0): 
	print("Lo lograste! Este es un Email válido ") 
else:
	print("Este Email no es válido, por favor intente de nuevo ") 

