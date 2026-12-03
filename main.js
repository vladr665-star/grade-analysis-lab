const calculateAverage = require("./average");
const findTopStudent = require("./topStudent");
const filterFailed = require("./failed");
const addLetterGrade = require("./letterGrade");

const grades = [
  { name: "Макар", score: 85 },
  { name: "Денис", score: 92 },
  { name: "Анна", score: 78 },
  { name: "Даша", score: 88 },
  { name: "Студент_X", score: 45 },
];

console.log("=== Анализ успеваемости ===");
console.log("Средний балл группы:", calculateAverage(grades));
console.log("Лучший студент:", findTopStudent(grades));
console.log("Список должников (< 60):", filterFailed(grades, 60));
console.log("Итоговая ведомость с оценками:");
console.table(addLetterGrade(grades));
