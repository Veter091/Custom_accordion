document.addEventListener('DOMContentLoaded', function() { 

    const questions = [
        {
        title: 'What is the difference between a UI and UX Designer?',
        description: 'This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.',
        id: 1,
        },

        {
        title: 'How to become a UI designer?',
        description: 'This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.',
        id: 2,
        },

        {
        title: 'What is the best UI design tool?',
        description: 'This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.',
        id: 3,
        },

        {
        title: 'What is the best place to learn Figma?',
        description: 'This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.',
        id: 4,
        },

        {
        title: 'Should designers code?',
        description: 'This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.',
        id: 5,
        },

        
    ]


    const accordion = document.querySelector('.accordion')
    const accordionBody = document.querySelector('.accordion-body')




    // Динамическое создание вопросов 
    function createQuestionDescription(questions) {

        questions.forEach((elem) => {
            let accordionItem = document.createElement('div')
            accordionItem.classList.add('accordion-item')
                
            accordionItem.innerHTML = 
            `
                <span class="accordion-text" id="${elem.id}">${elem.title}</span>
                <div class="accordion-icon"></div>
                <div class ="accordion-description">
                ${elem.description}
                <button class = "accordion-button">Learn more</button>
                </div>
            `
            accordionBody.append(accordionItem)
        })
    }

    createQuestionDescription(questions)


    // Добавление обработчика события (появление описания вопроса)
    accordion.addEventListener('click', (e) => {
        const accItem = e.target.closest('.accordion-item')

        if (!accItem) return 

        const accDescription = accItem.querySelector('.accordion-description')
        const accIcon = accItem.querySelector('.accordion-icon')
        const accText = accItem.querySelector('.accordion-text')

        if (accDescription.classList.contains('active')) {
            accDescription.classList.remove('active')
            accDescription.classList.add('closing')
            accIcon.classList.remove('active')
            accText.classList.remove('active')


            setTimeout(() => {
                accDescription.classList.remove('closing')
            }, 500)
        }

        else {
            accDescription.classList.add('active')
            accIcon.classList.add('active')
            accText.classList.add('active')
        }


    })
})