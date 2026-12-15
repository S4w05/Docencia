"use strict";

const {test} = require("node:test");
const assert = require("node:assert/strict");
const {attendanceTallies} = require("../src/attendance-math.js");

const student = {row: 12};
const days = [
  {date: "2026-12-01", marks: {12: "F"}},
  {date: "2026-12-02", marks: {12: "P"}},
  {date: "2026-12-03", marks: {12: "F"}},
  {date: "2026-12-04", marks: {}}
];

test("los borradores anteriores conservan una falta por día", () => {
  assert.deepEqual(attendanceTallies(student, days), {presents: 1, absences: 2, pending: 1});
});

test("cada F suma los módulos de la materia sin alterar P ni pendientes", () => {
  assert.deepEqual(attendanceTallies(student, days, "3"), {presents: 1, absences: 6, pending: 1});
  assert.deepEqual(attendanceTallies(student, days, 2), {presents: 1, absences: 4, pending: 1});
  assert.equal(days[0].marks[12], "F"); // No se reescriben los días ya capturados.
});

test("los periodos se pueden contar separadamente con la misma carga", () => {
  const partial = attendanceTallies(student, days.slice(0, 2), 3);
  const semester = attendanceTallies(student, days.slice(2), 3);
  assert.equal(partial.absences + semester.absences, 6);
  assert.equal(partial.presents + semester.presents, 1);
  assert.equal(partial.pending + semester.pending, 1);
});

test("valida módulos enteros positivos para no generar totales erróneos", () => {
  for (const value of ["", 0, -1, 1.5, "tres", 25, Infinity]) {
    assert.throws(() => attendanceTallies(student, days, value), RangeError);
  }
});
