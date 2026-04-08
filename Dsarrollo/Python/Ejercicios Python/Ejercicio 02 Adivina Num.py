#Programa para adivinar un numero al computador
#Ejercicio elaborado por Juank

import random 

def Adivina(x):

        print("============================================")
        print("   ADIVINARÁS UN NUMERO DEL COMPU    ")
        print("============================================")

        Aleat = random.randint(1, x)

        prediction = 0

        while prediction != Aleat:

                prediction = int(input(f"Adivina un número entre 1 y {x}: "))

                if prediction < Aleat:
                        print ("Intenta otra vez. Te daré una pista... Digistaste un número más pequeño ...")
                elif prediction > Aleat:
                        print("Intenta otra vez. Digitaste un número más grande que el del compu ")

        print(" Felicidades! Adivinaste el número! \n ")
        print(f"Cómo supiste que era el {Aleat} ? ")


Adivina(10)


        

Adivina(10)



