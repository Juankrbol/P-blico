# Programa hecho por Juank111
# Esta es una prueba de edad para un formulario:

edad = input("Por favor, digita tu edad:  ") 

if edad<3 or edad>95:
	print("Estas seguro de la edad? el numero digitado NO es valido para el sistema") 
	edad=(input("Intentalo de nuevo, por favor:  ")) 

else: 
	Edad = str(edad)
	print("Gracias por colaborar, podemos seguir... ") 
	print("La edad que Ud digitó fue " +(Edad)) 

