// 기본 타입 선언
let username = "Tom"; // 타입 추론
let message: string = "Hello, Tom"; // 타입명세
message = 8;
let hasValue: boolean = true;
let value = null;
let value2 = undefined;
let x: any = "welcome";
x = 4.5;
// 배열 타입 선언
let num: number[] = [1, 2, 3, 4, 5];
let num2: Array<number> = [3, 7, 9, 11];
const num3: readonly number[] = [11,33,55,66]; // 읽기만 가능한 배열
//num3.push(5);
// 다차원 배열
const martrix: number[][] = [
    [1,3,5],
    [4,8,12]
]
// 객체 타입
const user: {
    name: string;
    point: number;
    email?: string; // 선택적 속성
} = {
    name: "Tom",
    point: 3000
};
// 함수의 타입 지정
function add(a, b) {
    return a + b;
}
function add2(a: number, b: number): void {
    const c = a + b;
    console.log(c);
}
// type alias(별칭)
type User = {
    name: string;
    point: number;
    score: number;
};
const user2: User = {
    name: 'Mike',
    point: 12000,
    score: 3.5
}
// interface 정의
interface Animal {
    name: string;
    age: number;
}
interface Dog extends Animal {
    breed: string;
    bark(): void;   // 함수 정의
}
let myDog: Dog = {
    name: 'Happy',
    age: 5,
    breed: '진돗개',
    bark() {
        console.log('멍멍..');
    }
}
// 열거형(상수들의 나열)
enum Direction {
    Up,     // 0
    Down,   // 1
    Left,   // 2
    Right   // 3
};
const dir: Direction = Direction.Left;

function TypescriptDemo() {
    return (
        <div>
            <h1>Typescript Demo</h1>
            <p>Value : {message}</p>
        </div>
    )
}
export default TypescriptDemo;