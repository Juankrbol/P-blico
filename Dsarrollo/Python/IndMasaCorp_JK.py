## Evaluacion para analizar la caida de un objeto
## desarrollo por Juank

import random
import string
#import math

# def Titulo(): 
    
print("*****************************************************")
print("*         Bienvenido(a) al programa de IMC          *")
print("*               Desarrollado por Juank              *")
print("*             Aprendiendo Python en 2022            *")
print("*****************************************************")
    

    

def calcular_BMI(peso: float, altura: float)->float:
    imc = peso/((altura)**2)
    return imc

# Parte principal

peso = float(input("Digite su peso en Kilogramos: "))
estatura = float(input("Digite su estatura en metros: "))

# convierto los kilos y metros a libras y pulgadas
peso_lb = peso/0.45
altura_inch = estatura/0.025


indice = calcular_BMI(peso, estatura)
# print (titulo):
print("Su índice de masa corporal es: ", round(calcular_BMI(peso, estatura), 2))





# def f_1()->str:
#    return "Hola amigo"

# def f_2(palabra:str)->str:
#    return f_1()+str(palabra)

# resultado = (f_2("Juan"))

# print("El resultado de mi función es: "+ str(resultado))


      



