// Error ที่เจอคือ: data มี type เป็น unknown TypeScript ไม่อนุญาตให้เรียก method
// โดยตรงเพราะอาจไม่ใช่ string ต้อง narrow type ก่อนด้วย typeof

function processData(data: unknown): string {
	if (typeof data === "string") {
		return data.toUpperCase();
	}
	return "Not a string";
}

console.log(processData("hello")); // "HELLO"
console.log(processData(123)); // "Not a string"
