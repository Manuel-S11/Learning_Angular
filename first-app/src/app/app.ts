import { Component} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentComponent } from './student/student';
import { StringInterpolation } from './string-interpolation/string-interpolation';
import { PropertyBinding } from './property-binding/property-binding';

@Component({
  standalone: true,
  imports: [StudentComponent, StringInterpolation, PropertyBinding],
  templateUrl: `./app.html`, //external template
  // attribute selector
  // selector: '[app-root]',
  //mulit selector
  selector: '.app-root, app-root',
  //external css
  // styleUrl: './app.css',
  //inline css styles: [``],
  //inline template
  // template: `
  //   <h1 class="text-2xl text-center">Hello Angular, I am Manuel</h1>
  //
  //   <div class="flex justify-center items-center">
  //     <div class="max-w-2xl space-y-4 text-gray-800 leading-relaxed">
  //       <p>
  //         Salamanders are a group of amphibians with a lizard-like appearance, including short legs
  //         and a tail in both larval and adult forms.
  //       </p>
  //
  //       <aside
  //         class="w-full md:w-2/5 md:float-right md:ml-4 md:pl-4 my-4 md:my-0 border-l-4 border-sky-600 italic text-sky-800 bg-sky-50/50 p-3 md:bg-transparent md:p-0"
  //       >
  //         <p>The Rough-skinned Newt defends itself with a deadly neurotoxin.</p>
  //       </aside>
  //
  //       <p>
  //         Several species of salamander inhabit the temperate rainforest of the Pacific Northwest,
  //         including the Ensatina, the Northwestern Salamander and the Rough-skinned Newt. Most
  //         salamanders are nocturnal, and hunt for insects, worms and other small creatures.
  //       </p>
  //     </div>
  //   </div>
  // `,
})
export class App {
  protected readonly title = 'Hello I am the Root Component';
}
