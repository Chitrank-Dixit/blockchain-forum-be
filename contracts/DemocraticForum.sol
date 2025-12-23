// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "./GovernanceToken.sol";

contract DemocraticForum {
    address public owner;
    GovernanceToken public governanceToken;

    struct Post {
        uint id;
        address author;
        string title;
        string ipfsHash;
        uint votesFor;
        uint votesAgainst;
        Status status;
    }

    enum Status { Pending, Approved, Rejected }

    mapping(uint => Post) public posts;
    uint public postCount;

    mapping(uint => mapping(address => bool)) public hasVoted;

    event PostCreated(uint id, address author, string title, string ipfsHash);
    event Voted(uint postId, address voter, bool voteFor);

    constructor(address _governanceToken) {
        owner = msg.sender;
        governanceToken = GovernanceToken(_governanceToken);
    }

    function createPost(string memory _title, string memory _ipfsHash) public {
        require(governanceToken.balanceOf(msg.sender) > 0, "Must be a token holder to create a post");
        postCount++;
        posts[postCount] = Post(postCount, msg.sender, _title, _ipfsHash, 0, 0, Status.Pending);
        emit PostCreated(postCount, msg.sender, _title, _ipfsHash);
    }

    function voteOnPost(uint _postId, bool _voteFor) public {
        require(postCount >= _postId && _postId > 0, "Post does not exist");
        require(!hasVoted[_postId][msg.sender], "You have already voted on this post");
        require(governanceToken.balanceOf(msg.sender) > 0, "Must be a token holder to vote");

        if (_voteFor) {
            posts[_postId].votesFor++;
        } else {
            posts[_postId].votesAgainst++;
        }

        hasVoted[_postId][msg.sender] = true;
        emit Voted(_postId, msg.sender, _voteFor);
    }

    function approvePost(uint _postId) public {
        require(msg.sender == owner, "Only owner can approve posts");
        posts[_postId].status = Status.Approved;
    }

    function rejectPost(uint _postId) public {
        require(msg.sender == owner, "Only owner can reject posts");
        posts[_postId].status = Status.Rejected;
    }
}
