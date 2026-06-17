type User = {
  id: string;
  name: string;
  age?: number;
};

// Error ที่เจอคือ: user.age อาจเป็น undefined เพราะ age เป็น optional property
// TypeScript ไม่อนุญาตให้เปรียบเทียบ undefined >= 18 โดยตรง

function isAdult(user: User): boolean {
	return (user.age ?? 0) >= 18;
}

const result = isAdult({ id: "u01", name: "John" });
console.log(result); // false
