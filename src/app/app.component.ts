import { Component } from '@angular/core';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
})
export class AppComponent {
    title = 'mini-project';

    smoothScroll(targetId: string, event: Event): void {
        event.preventDefault();
        const element = document.getElementById(targetId);

        if (element) {
            const yOffset = -80;
            const y =
                element.getBoundingClientRect().top +
                window.pageYOffset +
                yOffset;

            window.scrollTo({
                top: y,
                behavior: 'smooth',
            });
        }
    }
}
