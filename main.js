
const InMemoryDB = require('./InMemoryDB');

const myDB = new InMemoryDB();

// Test Case 1: get(A) -> null
console.log("get('A'):", myDB.get("A")); 

// Test Case 2: put('A', 5) -> Should throw error
try {
    myDB.put("A", 5);
} catch (e) {
    console.log("put('A', 5) error:", e.message);
}

// Test Case 3: Transaction starts
console.log("begin_transaction()");
myDB.begin_transaction();

// Test Case 4: put('A', 5) -> Staged
myDB.put("A", 5);

// Test Case 5: get('A') -> null (because not committed yet)
console.log("get('A'):", myDB.get("A")); 

// Test Case 6: put('A', 6) -> Update staged
myDB.put("A", 6);

// Test Case 7: commit()
console.log("commit()");
myDB.commit();

// Test Case 8: get('A') -> 6
console.log("get('A'):", myDB.get("A")); 

// Test Case 9: commit() -> Should throw error
try {
    myDB.commit();
} catch (e) {
    console.log("commit() error:", e.message);
}

// Test Case 10: rollback() -> Should throw error
try {
    myDB.rollback();
} catch (e) {
    console.log("rollback() error:", e.message);
}

// Test Case 11: get('B') -> null
console.log("get('B'):", myDB.get("B")); 

// Test Case 12: begin_transaction()
console.log("begin_transaction()");
myDB.begin_transaction();

// Test Case 13: put('B', 10)
myDB.put("B", 10);

// Test Case 14: rollback()
console.log("rollback()");
myDB.rollback();

// Test Case 15: get('B') -> null (changes discarded)
console.log("get('B'):", myDB.get("B"));