function Footer() {
    return (
        <footer style={styles.footer}>
            <p>
                © 2026 Techglaz Blog | Built with ReactJS for Academic Project
            </p>
        </footer>
    );
}

const styles = {
    footer: {
        textAlign: "center",
        padding: "20px",
        marginTop: "40px",
        background: "#4f46e5",
        color: "white",
    },
};

export default Footer;