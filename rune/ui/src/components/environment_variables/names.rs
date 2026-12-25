//! What's wrong with a new variable's name, if anything: shells and most hosts take letters, digits and underscores,
//! not starting with a digit, and a name can only be set once. Mirrors
//! `web/src/components/environment-variables/names.ts`.

/// A sentence saying why `name` can't be added, or `None` when it can.
pub fn name_problem(name: &str, taken: &[&str]) -> Option<String> {
    if name.is_empty() {
        return Some("Enter a name.".into());
    }
    let word = |c: char| c.is_ascii_alphanumeric() || c == '_';
    if name.starts_with(|c: char| c.is_ascii_digit()) || !name.chars().all(word) {
        return Some("Use letters, digits and _, not starting with a digit.".into());
    }
    if taken.contains(&name) {
        return Some(format!("{name} is already set."));
    }
    None
}

#[cfg(test)]
mod tests {
    use super::name_problem;

    #[test]
    fn takes_letters_digits_and_underscores() {
        assert_eq!(name_problem("API_URL", &["PORT"]), None);
        assert_eq!(name_problem("_private2", &[]), None);
    }

    #[test]
    fn refuses_empty_malformed_and_taken_names() {
        assert_eq!(name_problem("", &[]).as_deref(), Some("Enter a name."));
        assert!(name_problem("2FA_KEY", &[]).is_some_and(|p| p.contains("not starting with a digit")));
        assert!(name_problem("API-URL", &[]).is_some_and(|p| p.contains("letters, digits and _")));
        assert!(name_problem("MY VAR", &[]).is_some_and(|p| p.contains("letters, digits and _")));
        assert_eq!(name_problem("PORT", &["PORT"]).as_deref(), Some("PORT is already set."));
    }
}
