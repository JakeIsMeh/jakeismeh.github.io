---
title: 'test'
subtitle: 'You should never be able to see this'
tags: ['testing', 'hello']
draft: true

# time: "2024-02-24 20:17:58Z"
date: '1999-06-10'
---

# Placeholder Title

This is a sentence.
This is also a sentence.
This is another sentence that drags on for a bit longer but not too long.
This is yet another sentence that drags on for a bit longer but now it is getting a bit too long.

_I can't wait for Vapor mode!_  
**I can't wait for Vapor mode!**  
_**I can't wait for Vapor mode!**_  
_I can't wait for Vapor mode!_  
**I can't wait for Vapor mode!**  
_**I can't wait for Vapor mode!**_

- abc
- def
- ghi
    - jkl
        - mno
            - pqr
                - stu
        - vwx
            - yz

```swift
let highScoreThreshold = 1000 // A constant with type Int. The type was inferred based on the provided value.

var currentScore = 980 // A variable with type Int.
currentScore = 1200 // The value of variables can change over time.

let playerMessage: String // A constant with explicit type String.
if currentScore > highScoreThreshold {
	playerMessage = "You are a top player!"
} else {
	playerMessage = "Better luck next time."
}

print(playerMessage) // Prints "You are a top player!"
```

<!-- oxfmt-ignore -->
```js [file.js]
export default () => {
	console.log('Cool beans');
};

export const wrong = () => {
    console.log('space indent is criminal');
};
```

```js
console.log('Not focused');
console.log('Focused'); // [!code focus]
console.log('Not focused');
```

```ts
console.log('No errors or warnings');
console.error('Error'); // [!code error]
console.warn('Warning'); // [!code warning]
```

```js {1,3-4} {"start":13}
console.log('1')
console.log('2')
console.log('3')
console.log('4')
```

```c
int main(int argc, char* argv[]) {
	protyping(); // [!code highlight]
	developing();
	testing(); // [!code --]
	deploying(); // [!code ++]
	return 1; // [!code warning]
}
```

```txt
Sparkle in the Twilight
Shimmer in the Sunset
```

```
The code glows bright on the display tonight
Not a culprit to be seen
A stack trace of desperation
And it looks like it’s on me

- Hoshino Lina & Cyan Nyan
```

```cpp

```

When $a \ne 0$, there are two solutions to $(ax^2 + bx + c = 0)$ and they are
$$ x = {-b \pm \sqrt{b^2-4ac} \over 2a} $$

> testing a b c  
> testing a b c  
> testing a b c

> foo
> bar

> Lift($$L$$) can be determined by Lift Coefficient ($$C_L$$) like the following
> equation.
>
> $$
> L = \frac{1}{2} \rho v^2 S C_L
> $$

#### Case Problem 0: Vector Algebra

$$\vert\overrightarrow{C}\vert = \sqrt{\vert{A}\vert^2 + \vert{B}\vert^2 + 2\vert{A}\vert\vert{B}\vert\cos{\varTheta}}$$

$$\vert\overrightarrow{C}\vert =\sqrt{\vert{A}\vert^2 + 4\vert{A}\vert^2 + 4\vert{A}\vert^2\cos{\varTheta}}$$

$$10^2 = 5\vert{A}\vert^2 + 4\vert{A}\vert^2 + 4\vert{A}\vert^2\cos{\varTheta}$$

Suppose $\vert{A}\vert = 3.56$. The rest is left as an exercise to the reader.

Try again with $\vert{A}\vert = 7.12$.

Angle between the two vectors:

$$
{\sin{30} = 2\sin\alpha}
{0.5 = 2\sin\alpha}
{\alpha = 14.477^\circ}
$$

$$
\left| \begin{array}{cc} x_{11} & x_{12} \\ x_{21} & x_{22} \end{array} \right|
$$

$$
\begin{array}{ccc}
a = 10 \\
b = 20 \\
b = 2a \\
2x^2 = 2 \cdot x^2
\end{array}
$$

$$
\begin{array}{rcr} z & = & a \\ f(x,y,z) & = & x + y + z \end{array}
$$

$$
\left\{ \begin{array}{l}
     2x + y = 6 \\
     y = 7
 \end{array} \right.
$$

**The Cauchy-Schwarz Inequality**
$$\left( \sum_{k=1}^n a_k b_k \right)^2 \leq \left( \sum_{k=1}^n a_k^2 \right) \left( \sum_{k=1}^n b_k^2 \right)$$

$$
a = 10 \\
b = 20 \\
b = 2a \\
2x^2 = 2 \cdot x^2
$$

`inline code`

| Syntax    | Description |
| --------- | ----------- |
| Header    | Title       |
| Paragraph | Text        |

|           |      |
| --------- | ---- |
| Paragraph | Text |
| Paragraph | Text |
| Paragraph | Text |
| Paragraph | Text |

Here's a sentence with a footnote. [^1]

[^1]: This is the footnote.

# H1

## H2

### H3

#### H4

##### H5

###### H6

# H1 `monospace` text

## H2 `monospace` text

### H3 `monospace` text

#### H4 `monospace` text

##### H5 `monospace` text

###### H6 `monospace` text

[`nuxt` is awesome](https://nuxt.com)

# [`nuxt` is awesome](https://nuxt.com)

## [`nuxt` is awesome](https://nuxt.com)

### [`nuxt` is awesome](https://nuxt.com)

#### [`nuxt` is awesome](https://nuxt.com)

###### [`nuxt` is awesome](https://nuxt.com)

- [x] build website
- [x] build blog
- [ ] ship it

<details open>
<summary>Shopping list</summary>

- Vegetables
- Fruits
- Fish

</details>

:heart: :sob: :scream:

![img](media/img.png)

:video{src="media/bwaaa.mp4" controls="true"}
<!-- :img{src="media/img.png"} -->

## SVG

![svg](media/dino.svg)

### Inline SVG

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 414.46" width="200">
  <title>dino</title>
  <path d="M133.69 256.8h-58c7.61-20.46 25.64-28.78 35-45.75-17.41-7.91-35.29-2-52.37-3.91-4.76-.52-11.55 1.95-12.86-4.74-.6-3.09 2.89-7.59 5.51-10.6 8.34-9.57 17.15-18.74 30.93-33.63-22.73 0-39.29-.09-55.84 0-10.74.08-16.4-4.14-7.2-13C57.05 108.24 87 62.32 134.46 35.32c39-22.14 79.91-31.45 123.76-15.18a123.51 123.51 0 0 0 60.72 6.71c23.58-3.11 43.19 6.3 49.79 31 5.75 21.58 19.44 33.48 39.24 40.65 11.3 4.1 22.39 8.81 33.53 13.35 45.5 18.6 59.5 69.61 30.21 110.25-13.63 18.9-59.71 34.51-83.43 27.24-13.33-4.08-26.55-7-40.52-6.78-33.2.47-52.75 16.75-59.78 49-6.67 30.56-6.49 61.72-7.83 92.6-1 22.2-7.58 23.35-26.54 16.32-43.44-16.1-81.35-40.38-117-69.37-16.91-13.74-24.93-27-11.84-47.67 4.32-6.88 5.42-15.82 8.92-26.64z" fill="#0d0e0e"/>
</svg>
