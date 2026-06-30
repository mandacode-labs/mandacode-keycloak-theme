import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "register.ftl" });

const meta = {
    title: "login/register.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => <KcPageStory />
};

export const WithEmailAlreadyExists: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                profile: {
                    attributesByName: {
                        username: { value: "johndoe" },
                        email: { value: "john.doe@gmail.com" },
                        firstName: { value: "John" },
                        lastName: { value: "Doe" }
                    }
                },
                messagesPerField: {
                    existsError: (fieldName: string, ...others: string[]) =>
                        [fieldName, ...others].includes("email"),
                    get: (fieldName: string) =>
                        fieldName === "email" ? "Email already exists." : undefined
                }
            }}
        />
    )
};
