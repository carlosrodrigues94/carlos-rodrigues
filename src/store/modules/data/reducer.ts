import { createReducer } from "@reduxjs/toolkit";
import { PortfolioState } from "./types";
import { actionSetPortfolioData } from "./actions";

import rocketgostack from "@/assets/images/gostack.png";
import fiap from "@/assets/images/fiap.png";
import ignite from "@/assets/images/ignite.png";
import efset from "@/assets/images/efset.png";

const InitialState: PortfolioState = {
  loading: false,
  error: null,
  data: {
    name: "Carlos Rodrigues",
    title: "SOFTWARE_ENGINEER",

    technologies: [
      "typescript",
      "nodejs",
      "docker",
      "go",
      "dynamodb",
      "mongodb",
      "terraform",
      "mysql",
      "postgresql",
      "aws",
      "rabbitmq",
      "kafka",
    ],
    skills: [
      "react",
      "redux",
      "nextjs",
      "jest",
      "nestjs",
      "adonisjs",
      "express",
      "graphql",
      "lambda",
      "ec2",
      "ecs",
      "sqs",
      "gcp",
    ],
    experiences: [
      {
        id: "6",
        company: "TheSteps.io",
        period: "2025 - Current",
        title: "Full-Stack Developer",
        description: "THE_STEPS_IO_EXPERIENCE",
        color: "#ADD8E6",
        technologies: [
          "react",
          "nextjs",
          "typescript",
          "nodejs",
          "postgresql",
          "graphql",
          "azure",
          "redux",
          "materialui"
        ],
      },
      {
        id: "5",
        company: "SysMap Solutions",
        period: "2023 - 2025",
        title: "Back-end Developer",
        description: "SYSMAP_EXPERIENCE",
        color: "#f39c12",
        technologies: [
          "nodejs",
          "nestjs",
          "aws",
          "lambda",
          "sqs",
          "dynamodb",
          "s3",
          "ecs",
          "terraform",
          "go"
        ],
      },
      {
        id: "4",
        company: "Ilia Digital",
        period: "2023",
        title: "Back-end Developer",
        description: "ILIA_DIGITAL_EXPERIENCE",
        color: "#3498db",
        technologies: [
          "nodejs",
          "typescript",
          "nestjs",
          "express",
          "docker",
          "mongodb",
          "postgresql",
          "mysql"
        ],
      },
      {
        id: "3",
        company: "Rocket.Chat",
        period: "2022 - 2023",
        title: "Back-end Developer",
        description: "ROCKET_CHAT_EXPERIENCE",
        color: "#F5455C",
        technologies: [
          "nodejs",
          "typescript",
          "mongodb",
          "graphql",
          "aws",
          "s3"
        ],
      },
      {
        id: "2",
        company: "Wiser",
        period: "2021 - 2022",
        title: "Back-end Developer",
        description: "WISER_EXPERIENCE",
        color: "#2ecc71",
        technologies: [
          "nodejs",
          "nestjs",
          "fastify",
          "postgresql",
          "docker",
          "kafka",
          "rabbitmq",
          "gcp"
        ],
      },
      {
        id: "1",
        company: "Debex Group",
        period: "2019 - 2021",
        title: "Full-Stack Developer",
        description: "DEBEX_GROUP_EXPERIENCE",
        color: "#f1c40f",
        technologies: [
          "react",
          "redux",
          "nodejs",
          "typescript",
          "adonisjs",
          "mysql",
          "aws"
        ],
      },
    ],

    temporaryExperiences: [
      {
        id: "t3",
        company: "Rivian Automotive",
        periodInMonths: 5,
        title: "Full-Stack Developer (Contract)",
        description: "RIVIAN_AUTOMOTIVE_TEMP_EXPERIENCE",
        color: "#6b7280",
        technologies: [
          "react",
          "typescript",
          "nodejs",
          "nestjs",
          "graphql",
          "postgresql",
          "aws",
          "ecs",
          "s3",
          "lambda",
          "sqs",
          "dynamodb"
        ],
      },
      {
        id: "t2",
        company: "Eagle SCD",
        periodInMonths: 6,
        title: "Back-end Developer (Contract)",
        description: "EAGLE_SCD_TEMP_EXPERIENCE",
        color: "#6b7280",
        technologies: [
          "nodejs",
          "nestjs",
          "express",
          "mongodb",
          "postgresql",
          "docker",
          "rabbitmq",
          "aws",
          "lambda",
          "sqs"
        ],
      },
      {
        id: "t1",
        company: "Serasa Experian",
        periodInMonths: 7,
        title: "Full-Stack Developer (Contract)",
        description: "SERASA_EXPERIAN_TEMP_EXPERIENCE",
        color: "#4b5563",
        technologies: [
          "react",
          "typescript",
          "nodejs",
          "nestjs",
          "express",
          "postgresql",
          "redux",
          "python",
          "django",
          "docker",
          "aws",
          "ecs",
          "s3",
          "lambda",
          "sqs",
          "dynamodb"
        ],
      },
    ],

    certifications: [
      {
        id: 1,
        name: "Rocketseat GoStack",
        year: 2019,
        file: rocketgostack,
        description: "CERTIFICATION_GO_STACK",
      },
      {
        id: 2,
        name: "Rocketseat Ignite",
        year: 2021,
        file: ignite,
        description: "CERTIFICATION_IGNITE",
      },
      {
        id: 3,
        name: "FIAP Cloud Fundamentals, Administration and Solution Architect",
        year: 2021,
        file: fiap,
        description: "CERTIFICATION_FIAP",
      },
      {
        id: 4,
        name: "EF SET English Certificate",
        year: 2023,
        file: efset,
        description: "CERTIFICATION_EF_SET",
      },
    ],


  },
}
export const portfolio = createReducer(InitialState, (builder) => {
  builder.addCase(actionSetPortfolioData, (state, action) => {
    state.data = action.payload;
  });
});
