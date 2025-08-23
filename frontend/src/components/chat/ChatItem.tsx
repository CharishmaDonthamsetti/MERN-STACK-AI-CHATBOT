import ReactMarkdown from 'react-markdown'
import reactGFM from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight';

import styles from "./ChatItem.module.css";
import 'highlight.js/styles/atom-one-dark.css';

import botIcon from "/logos/bot.png";
import { useAuth } from "../../context/context";

type Props = {
	content: string;
	role: string;
};

const ChatItem = (props: Props) => {
	const auth = useAuth();

	const getInitials = () => {
		if (!auth?.user?.name) return "U";
		const nameParts = auth.user.name.trim().split(" ");
		if (nameParts.length === 1) return nameParts[0][0].toUpperCase();
		return (nameParts[0][0] + nameParts[1][0]).toUpperCase();
	};

	const botMsg = (
		<div className={`${styles.parent} ${styles.bot_parent}`}>
			<div className={`${styles.avatar}`}>
				<img src={botIcon} alt='chat bot icon'></img>
			</div>
			<div className={`${styles.msg} markdown-body`}>
				<ReactMarkdown remarkPlugins={[reactGFM]} rehypePlugins={[rehypeHighlight]}>
					{props.content}
				</ReactMarkdown>
			</div>
		</div>
	);

	const userMsg = (
		<div className={`${styles.parent} ${styles.user_parent}`}>
			<div className={`${styles.avatar} ${styles.user_avatar}`}>
				{getInitials()}
			</div>
			<div className={styles.msg}>
				<p>{props.content}</p>
			</div>
		</div>
	);

	return (
		<>
			{props.role === "assistant" && botMsg}
			{props.role === "user" && userMsg}
		</>
	);
};

export default ChatItem;
