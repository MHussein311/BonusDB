

class InMemoryDB {
    constructor() {
        this.database = new Map();     // committed state
        this.transaction = new Map();  // temporary state
        this.inTransaction = false;    // transaction flag
    }

    /**
     * returns the value associated with the key or null if the key doesn’t exist
     */
    get(key) {
        // only sees committed state
        return this.database.has(key) ? this.database.get(key) : null;
    }

    /**
     * creates a new key with the provided value if a key doesn’t exist.
     * Otherwise it updates the value of an existing key.
     */
    put(key, value) {
        if (!this.inTransaction) {
            throw new Error("Error: Transaction is not in progress");
        }

        if (!Number.isInteger(value)) {
            throw new Error("Error: Value must be an integer");
        }

        // Updates go to the temporary transaction storage
        this.transaction.set(key, value);
    }

    /**
     * starts a new transaction
     */
    begin_transaction() {
        if (this.inTransaction) {
            throw new Error("Error: Transaction already in progress");
        }
        this.inTransaction = true;
        this.transaction.clear();
    }

    /**
     * applies changes made within the transaction to the main state
     */
    commit() {
        if (!this.inTransaction) {
            throw new Error("Error: No open transaction");
        }

        // Move all temporary updates to the real database
        for (const [key, value] of this.transaction) {
            this.database.set(key, value);
        }

        // Close transaction and clear staging
        this.inTransaction = false;
        this.transaction.clear();
    }

    /**
     * aborts all the changes made within the transaction
     */
    rollback() {
        if (!this.inTransaction) {
            throw new Error("Error: No open transaction");
        }

        //clear the transaction flag and data without saving
        this.inTransaction = false;
        this.transaction.clear();
    }
}

module.exports = InMemoryDB;