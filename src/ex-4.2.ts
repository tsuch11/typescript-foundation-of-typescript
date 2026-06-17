function processData(data: unknown): string {
  if (typeof data === "string") {
      return data.toUpperCase();
    }
  if (typeof data === "number") {
      return "Not a string";
    }
  return "Unknown type";
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ
// data ตรง type กำหนดเป็น unknown ซึ่งไม่สามารถเรียกใช้ method toUpperCase() ได้โดยตรง