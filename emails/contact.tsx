import React from "react";
import {
  Body,
  Html,
  Container,
  Tailwind,
  Text,
  Head,
  Section,
  Img,
  Hr,
} from "@react-email/components";

interface EmailProps {
  logoImage: string;
  name: string;
  email: string;
  phone: string;
  message: string;
}

const baseUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "";

const Email = ({
  name = "Test name",
  email = "test@test.com",
  phone = "+123",
  message = "Test message",
  logoImage = `${baseUrl}/static/logo.png`,
}: EmailProps) => {
  return (
    <Html>
      <Head />
      <Tailwind>
        <Body className="bg-white my-12 mx-auto font-sans p-4">
          <Container className="p-5 rounded-xl shadow-lg">
            <Img className="mx-auto" src={logoImage} width="195" height="36" />
            <Section className="rounded-md  mt-8">
              <Text className="font-semibold text-gray-700 text-[20px] leading-[110%] mt-0 block mb-2">
                Name:
              </Text>
              <Text className="font-medium text-gray-400 text-[16px] leading-[110%] my-0 block">
                {name}
              </Text>
            </Section>
            <Hr className="border-purple-300 my-4" />
            <Section className="rounded-md">
              <Text className="font-semibold text-gray-700 text-[20px] leading-[110%] mt-0 block mb-2">
                Email:
              </Text>
              <Text className="font-medium text-gray-400 text-[16px] leading-[110%] my-0 block">
                {email}
              </Text>
            </Section>
            <Hr className="border-purple-300 my-4" />
            <Section className="rounded-md">
              <Text className="font-semibold text-gray-700 text-[20px] leading-[110%] mt-0 block mb-2">
                Phone:
              </Text>
              <Text className="font-medium text-gray-400 text-[16px] leading-[110%] my-0 block">
                {phone}
              </Text>
            </Section>
            <Hr className="border-purple-300 my-4" />
            <Section className="rounded-md">
              <Text className="font-semibold text-gray-700 text-[20px] leading-[110%] mt-0 block mb-2">
                How did you hear about us?
              </Text>
              <Text className="font-medium text-gray-400 text-[16px] leading-[110%] my-0 block">
                {message}
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default Email;
