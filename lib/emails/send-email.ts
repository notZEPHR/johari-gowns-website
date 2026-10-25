import { ServerClient } from "postmark";

let postmarkClient: ServerClient | null = null;

const getPostmarkClient = () => {
    if (!postmarkClient) {
        postmarkClient = new ServerClient(process.env.POSTMARK_SERVER_TOKEN!);
    }
    return postmarkClient;
};

export const sendEmail = ({
                              from,
                              to,
                              replyTo,
                              subject,
                              html,
                              text
                          }: {
    from: string,
    to: string,
    replyTo: string,
    subject: string,
    html: string,
    text: string
}) => {
    return getPostmarkClient().sendEmail({
        From: from,
        To: to,
        ReplyTo: replyTo,
        Subject: subject,
        HtmlBody: html,
        TextBody: text,
        MessageStream: "broadcast"
    })
}