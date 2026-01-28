document.addEventListener('DOMContentLoaded', () => {
    const testsTakenElement = document.querySelector('.card:nth-child(1) .card-value');
    const signsIdentifiedElement = document.querySelector('.card:nth-child(2) .card-value');

    auth.onAuthStateChanged(user => {
        if (user) {
            const userId = user.uid;
            const assessmentCollections = [
                'dyslexia_family_assessment',
                'dyslexia_listening_assessment',
                'dysgraphia_speaking_assessment',
                
            ];

            let totalTestsTaken = 0;
            let totalSignsIdentified = 0;

            // Function to fetch data from a collection
            const fetchAssessmentData = (collectionName) => {
                return db.collection(collectionName)
                    .where('userId', '==', userId)
                    .get()
                    .then(querySnapshot => {
                        totalTestsTaken += querySnapshot.size;
                        querySnapshot.forEach(doc => {
                            const assessmentData = doc.data();
                            // Adjust 'signsIdentified' to the actual field name(s) in your documents
                            if (assessmentData.signsIdentified !== undefined) {
                                totalSignsIdentified += assessmentData.signsIdentified;
                            }
                            // You might have different fields for signs across assessments
                            // You might need more complex logic here based on your data structure
                        });
                    })
                    .catch(error => {
                        console.error(`Error fetching ${collectionName}:`, error);
                    });
            };

            // Fetch data from all assessment collections
            Promise.all(assessmentCollections.map(fetchAssessmentData))
                .then(() => {
                    testsTakenElement.textContent = totalTestsTaken;
                    signsIdentifiedElement.textContent = totalSignsIdentified;
                })
                .catch(error => {
                    console.error("Error fetching all assessment data:", error);
                    testsTakenElement.textContent = 'Error';
                    signsIdentifiedElement.textContent = 'Error';
                });

        } else {
            testsTakenElement.textContent = 'Login';
            signsIdentifiedElement.textContent = 'Login';
        }
    });
});