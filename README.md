# In-Memory Key-Value Database

This is a simple in-memory key-value database that supports transactions (commit and rollback) functionality.

## How to Run

1. Ensure Node.js is installed.
2. Clone this repository.
3. Run the verification script:
   ```bash
   node main.js
   ```

# Assignment Modification Suggestions

I think for the assignment to be more suitable as an official one, the instructions could be clarified to specify exactly how nested or multiple transactions should be handled (even if just to reject them). The requirements could also include additional DB features such as support for deleting keys or querying uncommitted values from a transaction. Some automated unit tests or a grading script would make evaluation consistent and efficient. 