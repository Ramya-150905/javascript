<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Tasks 2</title>
</head>
<body>
  
  <h3>1. Reverse a String</h3>
  <input type="text" id="reverseInput" placeholder="Enter a string">
  <button onclick="reverseString()">Reverse</button>
  <p id="reverseOutput"></p>
  <h3>2. Check Prime Number</h3>
  <input type="number" id="primeInput" placeholder="Enter a number">
  <button onclick="checkPrime()">Check</button>
  <p id="primeOutput"></p>
  <h3>3. Remove Duplicates from Array</h3>
  <input type="text" id="dupInput" placeholder="Enter numbers (e.g. 1,2,2,3)">
  <button onclick="removeDuplicates()">Remove</button>
  <p id="dupOutput"></p>
  <h3>4. Count Occurrences in Array</h3>
  <input type="text" id="countInput" placeholder="Enter items (e.g. apple,banana,apple)">
  <button onclick="countOccurrences()">Count</button>
  <p id="countOutput"></p>
  <h3>5. Check Palindrome</h3>
  <input type="text" id="palInput" placeholder="Enter a word">
  <button onclick="checkPalindrome()">Check</button>
  <p id="palOutput"></p>

  <script>
    function reverseString() {
      let str = document.getElementById("reverseInput").value;
      let reversed = str.split('').reverse().join('');
      document.getElementById("reverseOutput").innerText = "Reversed: " + reversed;
    }
    function checkPrime() {
      let num = parseInt(document.getElementById("primeInput").value);
      if (num <= 1) {
        document.getElementById("primeOutput").innerText = num + " is not a prime number.";
        return;
      }
      for (let i = 2; i < num; i++) {
        if (num % i === 0) {
          document.getElementById("primeOutput").innerText = num + " is not a prime number.";
          return;
        }
      }
      document.getElementById("primeOutput").innerText = num + " is a prime number!";
    }
    function removeDuplicates() {
      let arr = document.getElementById("dupInput").value.split(',').map(Number);
      let unique = [...new Set(arr)];
      document.getElementById("dupOutput").innerText = "Unique Array: " + unique.join(', ');
    }
    function countOccurrences() {
      let arr = document.getElementById("countInput").value.split(',');
      let count = {};
      arr.forEach(item => {
        item = item.trim();
        count[item] = (count[item] || 0) + 1;
      });
      document.getElementById("countOutput").innerText = JSON.stringify(count);
    }
    function checkPalindrome() {
      let str = document.getElementById("palInput").value;
      let reversed = str.split('').reverse().join('');
      if (str === reversed) {
        document.getElementById("palOutput").innerText = str + " is a Palindrome!";
      } else {
        document.getElementById("palOutput").innerText = str + " is NOT a Palindrome.";
      }
    }
  </script>
</body>
</html>
