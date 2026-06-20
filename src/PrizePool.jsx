import { useState, useEffect } from "react";
import { ethers } from "ethers";

const contractAddress = "0xae99cbbEEf239Ae49f5A29C5dB15837b11390330";

const abi = [
  "function owner() view returns (address)",
  "function poolTotal() view returns (uint256)",
  "function distribuido() view returns (bool)",
  "function rankedSeason() view returns (address)",
  "function premioDe(address) view returns (uint256)",
];

function PrizePool({ provider }) {
  const [owner, setOwner] = useState("");
  const [poolTotal, setPoolTotal] = useState("");
  const [distribuido, setDistribuido] = useState(null);
  const [rankedSeason, setRankedSeason] = useState("");
  const [addressInput, setAddressInput] = useState("");
  const [premio, setPremio] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const contract = new ethers.Contract(contractAddress, abi, provider);

      const owner = await contract.owner();
      setOwner(owner);

      const poolTotal = await contract.poolTotal();
      setPoolTotal(ethers.formatEther(poolTotal));

      const distribuido = await contract.distribuido();
      setDistribuido(distribuido);

      const rankedSeason = await contract.rankedSeason();
      setRankedSeason(rankedSeason);
    } catch (err) {
      console.log(err);
    }
  }

  async function checkPremio(evt) {
    evt.preventDefault();
    try {
      const contract = new ethers.Contract(contractAddress, abi, provider);
      const premio = await contract.premioDe(addressInput);
      setPremio(ethers.formatEther(premio));
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="container">
      <h1>Prize Pool</h1>

      <div className="balance">Owner: {owner}</div>
      <div className="balance">Pool Total: {poolTotal} ETH</div>
      <div className="balance">Prizes distributed: {distribuido === null ? "..." : distribuido ? "Yes" : "No"}</div>
      <div className="balance">Ranked Season: {rankedSeason}</div>

      <form onSubmit={checkPremio}>
        <label>
          Check prize for address:
          <input
            placeholder="0x..."
            value={addressInput}
            onChange={(e) => setAddressInput(e.target.value)}
          />
        </label>
        <input type="submit" className="button" value="Check" />
      </form>

      {premio && <div className="balance">Prize: {premio} ETH</div>}
    </div>
  );
}

export default PrizePool;