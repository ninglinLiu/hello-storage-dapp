// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title SimpleStorage
 * @dev A simple contract that stores and retrieves a number
 */
contract SimpleStorage {
    // State variable to store the number
    uint256 private storedNumber;
    
    // Event emitted when a number is stored
    event NumberStored(uint256 indexed newNumber, address indexed user);
    
    /**
     * @dev Store a number in the contract
     * @param _number The number to store
     */
    function store(uint256 _number) public {
        storedNumber = _number;
        emit NumberStored(_number, msg.sender);
    }
    
    /**
     * @dev Retrieve the stored number
     * @return The stored number
     */
    function retrieve() public view returns (uint256) {
        return storedNumber;
    }
    
    /**
     * @dev Get the current stored number (alternative to retrieve)
     * @return The stored number
     */
    function getStoredNumber() public view returns (uint256) {
        return storedNumber;
    }
}
