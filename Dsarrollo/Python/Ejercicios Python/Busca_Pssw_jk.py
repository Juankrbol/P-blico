# Ensayo para crakear contraseñas...
# Copiado de internet, por Juank

import hashlib

pssw = 0
input_hash = input("Inserte la contraseña Hasheada:  ") 
pass_doc = input("Inserte el Diccionario:  ")

try:
    pass_file = open(pass_doc, 'r')
except:
    input("Error:  " + pass_doc + " no ha sido encontrada ")

for palabra in pass_file:
    palabra_cifrada = palabra.enconde('utf-8')
    palabra_hasheada = hashlib.md5(palabra_cifrada.strip())
    digest = palabra_hasheada.hexdigest()

    if digest == input_hash:
        print("Contraseña encontrada!! \n La contraseña es: " + palabra)
        encontrada = 1
        break

if not encontrada:
    print("Contraseña no encontrada en el archivo " + pass_doc)

    
