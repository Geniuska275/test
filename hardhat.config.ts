import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
require("dotenv").config();

const { PRIVATE_KEY, COREDAO_URL,  } = process.env;

const config: HardhatUserConfig = {
  solidity: "0.8.28",

  networks: {
    coredao: {
      url: COREDAO_URL!,
      accounts: [`0x${PRIVATE_KEY}`],
        // EIP-1559 fees
    },

  },

  etherscan: {
    apiKey: {
      liskSepolia: "empty", // optional if you don’t plan verification
      arc: "empty",
    },
    customChains: [
      {
        network: "liskSepolia",
        chainId: 4202,
        urls: {
          apiURL: "https://sepolia-blockscout.lisk.com/api",
          browserURL: "https://sepolia-blockscout.lisk.com",
        },
      },
      {
        network: "arc",
        chainId: 5042002,
        urls: {
          apiURL: "https://rpc.testnet.arc.network",
          browserURL: "https://rpc.testnet.arc.network",
        },
      },
    ],
  },
};

export default config;