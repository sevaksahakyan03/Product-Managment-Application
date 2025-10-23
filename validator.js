
export default function validation(req, res, next) {
    if (req.method === "POST") {
        const age = req.body.age;

        if (age === undefined) {
            return res.status(400).json({ error: "Age isnt provided." });
        }

        if (age < 18) {
            return res.status(403).json({ error: "You must be 18 or older to add products." });
        }
    }

    next();
}
