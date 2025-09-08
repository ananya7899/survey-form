
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');

    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent page reload

        // Collect input values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const age = document.getElementById('age').value.trim();
        const role = document.getElementById('role').value;

        // Radio button value
        const recommend = document.querySelector('input[name="recommend"]:checked')?.value || '';

        // Checkbox values
        const improvements = Array.from(document.querySelectorAll('input[name="improvements"]:checked'))
                                 .map(el => el.value);

        // Textarea value
        const comments = document.getElementById('comments').value.trim();

        // Create an object with all data
        const formData = {
            name,
            email,
            age,
            role,
            recommend,
            improvements,
            comments
        };

        // Output form data to console
        console.log('Form Submitted:', formData);

        // Show a success message
        alert('Thank you for submitting the survey! Check console for submitted data.');

        // Reset form fields
        form.reset();
    });
});

