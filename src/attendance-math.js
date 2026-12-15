"use strict";

/**
 * Devuelve las asistencias por días y las faltas por módulos.
 * Se mantiene la marca P/F por día, incluso cuando cambia la carga de módulos
 * de una materia. Los días sin fecha no deben recibirse en este recuento.
 */
function attendanceTallies(student, days, modulesPerDay = 1) {
  const modules = Number(modulesPerDay);
  if (!Number.isSafeInteger(modules) || modules < 1 || modules > 24) {
    throw new RangeError("Los módulos por día deben ser un entero entre 1 y 24.");
  }
  let presents = 0, absentDays = 0, pending = 0;
  for (const day of days) {
    const mark = day.marks?.[student.row];
    if (mark === "P") presents++;
    else if (mark === "F") absentDays++;
    else pending++;
  }
  return {presents, absences: absentDays * modules, pending};
}

if (typeof module !== "undefined" && module.exports) module.exports = {attendanceTallies};
