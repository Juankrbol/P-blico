#programa por Juank

print ('Iniciemos bien: Por favor escribe tu nombre: \n')
Nom = str(input ('Nombre: '))

print (' Gracias!  \n')

print (Nom, ' Ahora por favor, voy a solicitar dos números para jugar:  ')
print (' pero asegúrate que estén entre 1 y 100, porque aún no sé más números.  \n')

Var_uno = round (float (input(' Escribe el primer número: ')), 2)
if Var_uno < 1 or Var_uno > 100:
    print (' por favor recuerda que el número debe estar comprendido entre 1 y 100 ')

Var_dos = round (float (input(' Escribe el segundo número: ')), 2)
if Var_dos < 1 or Var_dos > 100:
    print (' por favor recuerda que el número debe estar comprendido entre 1 y 100 ')

if Var_uno > Var_dos:
    var_u = Var_uno
    var_d = Var_dos
else:
    var_u = Var_dos
    var_d = Var_uno

Res_sum = var_u + var_d
Res_res = var_u - var_d
Res_mul = var_u * var_d
Res_div = var_u / var_d
Res_mod = var_u % var_d
Res_exp = var_u ** var_d
Res_div_e = var_u // var_d
# Resul = var_u + var_d
# Resul = var_u + var_d
# Resul = var_u + var_d

print ("Te voy a mostrar unas operaciones: ")
print ("Tomo el mayor, para más facilidad")
print (var_u,  '  > ', var_d, ' ')
print ("Entonces...  Opero así:  ")
print (var_u,  '  + ', var_d, ' = ', Res_sum)
print (var_u,  '  - ', var_d, ' = ', Res_res)
print (var_u,  '  X ', var_d, ' = ', Res_mul)
print (var_u,  '  / ', var_d, ' = ', Res_div)
print (var_u,  '  Mod ', var_d, ' = ', Res_mod)
print (var_u,  '  Exp ', var_d, ' = ', Res_exp)
print (var_u,  '  Div/Exacta ', var_d, ' = ', Res_div_e)

print ("Espero que te haya gustado. Lo hizo Juank")
print (' Fin. ')

