import getUnicodeFlagIcon from "country-flag-icons/unicode";
import {
  IconType,
  SiReact,
  SiDocker,
  SiTypescript,
  SiRedux,
  SiGo,
  SiNextdotjs,
  SiJest,
  SiMongodb,
  SiPostgresql,
  SiNestjs,
  SiNodedotjs,
  SiAmazondynamodb,
  SiTerraform,
  SiMysql,
  SiAwslambda,
  SiAmazonec2,
  SiAmazons3,
  SiGooglecloud,
  SiGraphql,
  SiExpress,
  SiAdonisjs,
  SiFastify,
  SiAmazonecs,
  SiAmazonsqs,
  SiTailwindcss,
  SiLinux,
  SiRabbitmq,
  SiKubernetes,
  SiRedis,
  SiApachekafka,
  SiMui,
  SiPython,
  SiDjango,

  // HEX
  SiReactHex,
  SiTypescriptHex,
  SiGoHex,
  SiReduxHex,
  SiNextdotjsHex,
  SiJestHex,
  SiAmazondynamodbHex,
  SiMongodbHex,
  SiPostgresqlHex,
  SiNestjsHex,
  SiNodedotjsHex,
  SiDockerHex,
  SiTerraformHex,
  SiMysqlHex,
  SiAwslambdaHex,
  SiAmazonec2Hex,
  SiAmazons3Hex,
  SiGooglecloudHex,
  SiGraphqlHex,
  SiExpressHex,
  SiAdonisjsHex,
  SiFastifyHex,
  SiAmazonecsHex,
  SiAmazonsqsHex,
  SiTailwindcssHex,
  SiLinuxHex,
  SiRabbitmqHex,
  SiKubernetesHex,
  SiRedisHex,
  SiApachekafkaHex,
  SiMuiHex,
  SiPythonHex,
  SiDjangoHex,
} from "@icons-pack/react-simple-icons";

import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { TbBrandAzure } from "react-icons/tb";

/** Microsoft Azure is not in @icons-pack/react-simple-icons; Tabler provides a brand mark. */
const SiAzure = TbBrandAzure as IconType;

/** Azure brand blue (Simple Icons no longer ships SiMicrosoftazure). */
const SiAzureHex = "#0078D4";

export const icons: Record<string, IconType> = {
  // Frontend
  react: SiReact,
  nextjs: SiNextdotjs,
  redux: SiRedux,
  tailwind: SiTailwindcss,
  materialui: SiMui,

  // Backend
  nodejs: SiNodedotjs,
  typescript: SiTypescript,
  nestjs: SiNestjs,
  express: SiExpress,
  adonisjs: SiAdonisjs,
  fastify: SiFastify,
  graphql: SiGraphql,
  python: SiPython,
  django: SiDjango,
  go: SiGo,

  // Databases
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  mysql: SiMysql,
  dynamodb: SiAmazondynamodb,
  redis: SiRedis,

  // Cloud / DevOps
  aws: SiAmazonec2, // generic AWS fallback
  lambda: SiAwslambda,
  ec2: SiAmazonec2,
  s3: SiAmazons3,
  ecs: SiAmazonecs,
  sqs: SiAmazonsqs,
  terraform: SiTerraform,
  docker: SiDocker,
  kubernetes: SiKubernetes,
  gcp: SiGooglecloud,
  azure: SiAzure,
  linux: SiLinux,

  // Messaging / Streaming
  rabbitmq: SiRabbitmq,
  kafka: SiApachekafka,

  // Testing
  jest: SiJest,
};

export const iconColors: Record<string, string> = {
  react: SiReactHex,
  nextjs: SiNextdotjsHex,
  redux: SiReduxHex,
  tailwind: SiTailwindcssHex,
  materialui: SiMuiHex,

  nodejs: SiNodedotjsHex,
  typescript: SiTypescriptHex,
  nestjs: SiNestjsHex,
  express: SiExpressHex,
  adonisjs: SiAdonisjsHex,
  fastify: SiFastifyHex,
  graphql: SiGraphqlHex,
  python: SiPythonHex,
  django: SiDjangoHex,
  go: SiGoHex,

  postgresql: SiPostgresqlHex,
  mongodb: SiMongodbHex,
  mysql: SiMysqlHex,
  dynamodb: SiAmazondynamodbHex,
  redis: SiRedisHex,

  aws: SiAmazonec2Hex,
  lambda: SiAwslambdaHex,
  ec2: SiAmazonec2Hex,
  s3: SiAmazons3Hex,
  ecs: SiAmazonecsHex,
  sqs: SiAmazonsqsHex,
  terraform: SiTerraformHex,
  docker: SiDockerHex,
  kubernetes: SiKubernetesHex,
  gcp: SiGooglecloudHex,
  azure: SiAzureHex,
  linux: SiLinuxHex,

  rabbitmq: SiRabbitmqHex,
  kafka: SiApachekafkaHex,

  jest: SiJestHex,
};

export const IconsSocialMedia = {
  IconLinkedIn: FaLinkedin,
  IconGithub: FaGithub,
  IconMail: SiGmail,
};

export const IconsFlags = {
  en_US: getUnicodeFlagIcon("US"),
  pt_BR: getUnicodeFlagIcon("BR"),
  es_ES: getUnicodeFlagIcon("ES"),
};
