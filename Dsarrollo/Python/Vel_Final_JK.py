
## Evaluacion para analizar la caida de un objeto
## desarrollo por Juank

print("*****************************************************")
print("*        Bienvenido(a) al programa de caidas        *")
print("*               Desarrollado por Juank              *")
print("*             Aprendiendo Python en 2022            *")
print("*****************************************************")

# import math.sqrt
# El comando import math e import cmath, no funcionaron
# Además la fórmula para hallar la Vf la encontré como: aceleración * tiempo de caida
# y finalmente el IDLE de Python no reconoce la función sqrt
# entonces lo cambié para que funcione.

# def vel_en_caida_libre(v0: float, vf: float, altura: float, aceleracion: float, g: float)->float:
#    aceleracion = float((9.8)**2)
#    v0 = 0
#    vf =(float(sqrt((v0)**2)+2*aceleracion*altura))
#    return vf

def vel_en_caida_libre(v0: float, vf: float, altura: float, aceleracion: float)->float:
        vf = (float((v0)**2)+2*aceleracion*altura)
        
        
v0 = 0
aceleracion = float((9.81)**2)
altura = float(input("Por favor digite la altura de caida: "))
vf = float(((v0)**2)+2*aceleracion*altura)

Golpe = vf

# (vel_en_caida_libre(v0, aceleracion, altura, vf))
    

print("La velocidad final es: ", round((Golpe), 2), "metros por segundo")



 

