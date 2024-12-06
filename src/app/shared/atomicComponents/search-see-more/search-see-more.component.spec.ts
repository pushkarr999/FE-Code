import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchSeeMoreComponent } from './search-see-more.component';

describe('SearchSeeMoreComponent', () => {
  let component: SearchSeeMoreComponent;
  let fixture: ComponentFixture<SearchSeeMoreComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SearchSeeMoreComponent],
    });
    fixture = TestBed.createComponent(SearchSeeMoreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
