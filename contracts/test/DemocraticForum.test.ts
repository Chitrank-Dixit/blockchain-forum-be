
import { expect } from "chai";
import { ethers } from "hardhat";
import { DemocraticForum, GovernanceToken } from "../../types/ethers-contracts";

describe("DemocraticForum", function () {
    let democraticForum: DemocraticForum;
    let governanceToken: GovernanceToken;
    let owner: any;
    let addr1: any;
    let addr2: any;

    beforeEach(async function () {
        [owner, addr1, addr2] = await ethers.getSigners();

        // Deploy Governance Token
        const GovernanceToken = await ethers.getContractFactory("GovernanceToken");
        governanceToken = (await GovernanceToken.deploy()) as unknown as GovernanceToken;
        await governanceToken.waitForDeployment();

        // Deploy Forum
        const DemocraticForum = await ethers.getContractFactory("DemocraticForum");
        democraticForum = (await DemocraticForum.deploy(await governanceToken.getAddress())) as unknown as DemocraticForum;
        await democraticForum.waitForDeployment();

        // Mint tokens for testing
        await governanceToken.mint(owner.address, 1000);
        await governanceToken.mint(addr1.address, 500);
    });

    it("Should create a post", async function () {
        const tx = await democraticForum.createPost("Test Title", "QmTestHash");
        await tx.wait();

        const post = await democraticForum.posts(1);
        expect(post.title).to.equal("Test Title");
        expect(post.author).to.equal(owner.address);
    });

    it("Should allow voting", async function () {
        await democraticForum.createPost("Test Title", "QmTestHash");

        await democraticForum.connect(addr1).voteOnPost(1, true);

        const post = await democraticForum.posts(1);
        expect(post.votesFor).to.equal(1);
    });

    it("Should prevent double voting", async function () {
        await democraticForum.createPost("Test Title", "QmTestHash");

        await democraticForum.connect(addr1).voteOnPost(1, true);

        await expect(
            democraticForum.connect(addr1).voteOnPost(1, true)
        ).to.be.revertedWith("You have already voted on this post");
    });
});
