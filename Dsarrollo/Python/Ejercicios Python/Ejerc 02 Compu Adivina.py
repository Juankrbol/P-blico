#Programa para que el computador adivine MI numero
#Ejercicio elaborado por Juank 06/2022 

import random 

def Compu_Adivina(x):

        print("==================================================")
        print("  RETARAS AL COMPU A ADIVINAR TU NUMERO  ")
        print("==================================================\n")
        print(f"Por favor selecciona un Numero entre 1 y {x} para intentar adivinarlo...  ")
        L = input("Por favor escribe el número en un papel y cuando estés listo, pulsa la 'L' ")
        
        Lim_Inf = 1
        Lim_Sup = x
        Rta = " "

        while Rta != "c":

            if Lim_Inf  != Lim_Sup:
                prediction = random.randint(Lim_Inf, Lim_Sup)
            else:
                prediction = Lim_Sup

            Rta = input(f"Mi prediccion es {prediction}. Si es más alta, digita 'A'.  Si es más baja, digita 'B'. Pero si es correcta, digita 'C' ").lower() 

            if Rta == "b":
                Lim_Inf = prediction +1
            elif Rta == "a":
                Lim_Sup = prediction -1
                
        print(f" SSIIIIII...!!  Soy una Compu fabulosa!  Pude adivinar el  numero  {prediction} ") 
        
Compu_Adivina(10)
