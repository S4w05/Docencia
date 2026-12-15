# Manual de Docencia

Docencia lleva listas de alumnos, asistencias y calificaciones por materia y periodo. Guarda los datos en tu equipo y exporta los resultados a Excel.

## Instalar y abrir

- **Mac.** Cierra Docencia, abre el DMG universal y arrastra Docencia a Aplicaciones, sustituyendo la versión anterior; también puedes usar el instalador universal `.pkg`. Funciona con Apple Silicon e Intel en macOS 15 o posterior. El paquete carece de firma Developer ID y de notarización de Apple.
- **Windows.** Extrae todo el ZIP y abre `Docencia.exe` dentro de la carpeta extraída.
- **Linux.** Extrae el archivo `.tar.gz` y abre `docencia` dentro de la carpeta extraída.

## Importar y organizar una lista

1. Pulsa **Importar lista de Excel** y elige un archivo `.xlsx`. Si Docencia pide identificar las columnas, usa **Ajustar columnas y filas**.
2. En **Listas guardadas**, elige el grupo. Si el libro tiene varias hojas, elige la que vas a usar.
3. Pulsa **+ Materia** para dar de alta un curso. Dentro de la materia, añade los periodos que necesites con **+ Parcial** o **+ Semestral**.

## Pasar asistencia

1. Elige la materia y el periodo. En **Asistencia diaria**, fija la fecha.
2. Junto a la fecha, indica **Módulos por día** (de 1 a 24). Es un ajuste de la **materia**, compartido por todos sus días y periodos; se guarda automáticamente. Las listas anteriores usan 1 módulo si no se ha indicado otro valor.
3. Marca **Presente** o **Falta** para cada estudiante. Cada **Falta** cuenta tantos módulos como hayas configurado: si el día equivale a 3 módulos, dos días con falta suman 6 faltas. Los **Presentes** y **Pendientes** siguen contándose por días. Si cambias los módulos, se recalculan también las faltas ya registradas en esa materia.
4. Si vuelves a pulsar la opción marcada, la asistencia queda pendiente. Usa **Quitar día** para retirar una sesión.

## Capturar calificaciones

- En **Calificaciones**, añade las actividades del periodo, ajusta sus puntos y captura cada nota en la escala de 0 a 100.
- En **Recuento de materia**, revisa los resultados acumulados y asigna los puntos de los parciales y del semestral. El reparto inicial es 50 y 50. Por ejemplo, un promedio de 90 en parciales y un 92 en el semestral dan **45 + 46 = 91**.

## Exportar a Excel

Abre **Vista previa** para revisar las tablas. Pulsa **Descargar Excel** y elige dónde guardar la copia. Cuando Docencia reconoce la plantilla institucional, llena el periodo, las calificaciones y el total de faltas ponderadas por módulos. El libro también puede incluir hojas con la asistencia diaria y el recuento de la materia.

## Administrar tus listas

- **Cambiar de equipo o respaldar.** En **Carpeta de datos** puedes abrir la ubicación y consultar qué carpeta usa Docencia. Guarda una copia de esa carpeta si necesitas un respaldo.
- **Archivar lista.** Usa **Carpeta de datos > Archivar lista abierta** para quitar una lista de la vista y devolverla después con **Restaurar lista**.
- **Eliminar lista.** En **Listas guardadas**, elige una lista y pulsa **Eliminar lista**. Al confirmar, Docencia envía a la papelera su copia local, las calificaciones y la asistencia. Tu archivo Excel original y los libros que ya exportaste quedan en sus ubicaciones.
- **Empezar otro semestre.** Usa **Archivar semestre e iniciar otro** para abrir un semestre vacío. Puedes volver a uno anterior desde **Semestres guardados**.
